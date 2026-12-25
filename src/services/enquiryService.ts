import { siteConfig } from '../data/siteConfig';

export interface EnquiryPayload {
  studentName: string;
  parentName: string;
  phone: string;
  studentClass: string;
  course: string;
  message: string;
  leadSource: string;
  consentAccepted: boolean;
  honeypot?: string;
  formOpenedAt?: number;
}

export interface ValidationErrors {
  studentName?: string;
  parentName?: string;
  phone?: string;
  studentClass?: string;
  course?: string;
  message?: string;
  consentAccepted?: string;
  general?: string;
}

export interface EnquiryResponse {
  ok: boolean;
  enquiryId?: string;
  statusCode: 'SUCCESS' | 'VALIDATION_ERROR' | 'DUPLICATE' | 'NOT_CONFIGURED' | 'NETWORK_ERROR' | 'SERVER_ERROR';
  message: string;
}

const DUPLICATE_CACHE_KEY = 'ncc_recent_enquiries_v1';
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function validateEnquiry(payload: EnquiryPayload): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!payload.studentName.trim() || payload.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s full name (at least 2 characters).';
  }

  if (!payload.parentName.trim() || payload.parentName.trim().length < 2) {
    errors.parentName = 'Please enter the parent or guardian’s name.';
  }

  if (!payload.phone.trim()) {
    errors.phone = 'Please enter a 10-digit Indian mobile number.';
  } else if (!isValidIndianMobile(payload.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }

  if (!payload.studentClass.trim()) {
    errors.studentClass = 'Please select or enter the student’s class / standard.';
  }

  if (!payload.course.trim()) {
    errors.course = 'Please select an interested course.';
  }

  if (payload.message.trim().length > 1000) {
    errors.message = 'Message should be 1000 characters or fewer.';
  }

  if (!payload.consentAccepted) {
    errors.consentAccepted = 'Please confirm consent so the institute can respond to your enquiry.';
  }

  return errors;
}

function getDuplicateKey(phone: string, course: string): string {
  return `${normalizeIndianMobile(phone)}::${course.trim().toLowerCase()}`;
}

function checkRecentDuplicate(phone: string, course: string): boolean {
  try {
    const raw = sessionStorage.getItem(DUPLICATE_CACHE_KEY);
    if (!raw) return false;
    const records = JSON.parse(raw) as Record<string, number>;
    const key = getDuplicateKey(phone, course);
    const timestamp = records[key];
    return typeof timestamp === 'number' && Date.now() - timestamp < DUPLICATE_WINDOW_MS;
  } catch {
    return false;
  }
}

function recordSubmittedEnquiry(phone: string, course: string): void {
  try {
    const raw = sessionStorage.getItem(DUPLICATE_CACHE_KEY);
    const records: Record<string, number> = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    const now = Date.now();
    for (const [key, ts] of Object.entries(records)) {
      if (now - ts >= DUPLICATE_WINDOW_MS) {
        delete records[key];
      }
    }
    records[getDuplicateKey(phone, course)] = now;
    sessionStorage.setItem(DUPLICATE_CACHE_KEY, JSON.stringify(records));
  } catch {
    // Ignore sessionStorage restrictions in private browsing modes
  }
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResponse> {
  // Spam prevention: honeypot & instant-bot submission check
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      ok: false,
      statusCode: 'VALIDATION_ERROR',
      message: 'Submission could not be processed. Please refresh and try again.',
    };
  }

  if (payload.formOpenedAt && Date.now() - payload.formOpenedAt < 1500) {
    return {
      ok: false,
      statusCode: 'VALIDATION_ERROR',
      message: 'Please review the form details for a moment before submitting.',
    };
  }

  const validationErrors = validateEnquiry(payload);
  if (Object.keys(validationErrors).length > 0) {
    return {
      ok: false,
      statusCode: 'VALIDATION_ERROR',
      message: 'Please correct the highlighted fields before submitting.',
    };
  }

  if (checkRecentDuplicate(payload.phone, payload.course)) {
    return {
      ok: false,
      statusCode: 'DUPLICATE',
      message:
        'An enquiry for this mobile number and course was already submitted recently. Please wait a few minutes before submitting again.',
    };
  }

  const endpoint = siteConfig.contact.enquiryEndpoint;
  if (!endpoint) {
    return {
      ok: false,
      statusCode: 'NOT_CONFIGURED',
      message:
        'Google Sheets enquiry backend is not configured yet. Please set VITE_ENQUIRY_ENDPOINT in your .env file following docs/GOOGLE_SHEETS_SETUP.md to enable live enquiry storage.',
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        studentName: payload.studentName.trim(),
        parentName: payload.parentName.trim(),
        phone: normalizeIndianMobile(payload.phone),
        studentClass: payload.studentClass.trim(),
        course: payload.course.trim(),
        message: payload.message.trim(),
        leadSource: payload.leadSource,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        ok: false,
        statusCode: 'SERVER_ERROR',
        message: `Unable to save enquiry right now (server returned status ${response.status}). Please try again later.`,
      };
    }

    const data = (await response.json()) as {
      ok?: boolean;
      enquiryId?: string;
      code?: string;
      message?: string;
    };

    if (!data.ok) {
      return {
        ok: false,
        statusCode: data.code === 'DUPLICATE' ? 'DUPLICATE' : 'SERVER_ERROR',
        message: data.message || 'The server rejected the enquiry submission. Please check your details.',
      };
    }

    recordSubmittedEnquiry(payload.phone, payload.course);

    return {
      ok: true,
      enquiryId: data.enquiryId,
      statusCode: 'SUCCESS',
      message: data.message || 'Your admission enquiry has been recorded.',
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return {
        ok: false,
        statusCode: 'NETWORK_ERROR',
        message: 'The request timed out. Please check your internet connection and try again.',
      };
    }

    return {
      ok: false,
      statusCode: 'NETWORK_ERROR',
      message:
        'Network error while connecting to the enquiry service. Please verify your connection or Apps Script deployment.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
