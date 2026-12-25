/**
 * Google Apps Script Backend for Nico Coaching Classes
 * Target Spreadsheet Name: "Nico Coaching Classes - Enquiries"
 *
 * Columns (A to J):
 * A: Enquiry ID
 * B: Date & Time
 * C: Student Name
 * D: Parent Name
 * E: Phone Number
 * F: Class
 * G: Course
 * H: Message
 * I: Lead Source
 * J: Status (Default: "New")
 */

const SHEET_HEADERS = [
  'Enquiry ID',
  'Date & Time',
  'Student Name',
  'Parent Name',
  'Phone Number',
  'Class',
  'Course',
  'Message',
  'Lead Source',
  'Status',
];

const DUPLICATE_WINDOW_MINUTES = 15;

function doGet() {
  return createJsonResponse({
    ok: true,
    service: 'Nico Coaching Classes Enquiry Endpoint',
    status: 'ready',
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({
        ok: false,
        code: 'INVALID_REQUEST',
        message: 'Empty request payload.',
      });
    }

    const payload = JSON.parse(e.postData.contents);
    const studentName = sanitizeText(payload.studentName, 120);
    const parentName = sanitizeText(payload.parentName, 120);
    const phone = normalizeMobile(payload.phone);
    const studentClass = sanitizeText(payload.studentClass, 60);
    const course = sanitizeText(payload.course, 100);
    const message = sanitizeText(payload.message || '', 1000);
    const leadSource = sanitizeText(payload.leadSource || 'Website', 80);

    // Server-side validation
    if (studentName.length < 2) {
      return createJsonResponse({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Student Name is required (minimum 2 characters).',
      });
    }

    if (parentName.length < 2) {
      return createJsonResponse({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Parent/Guardian Name is required.',
      });
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return createJsonResponse({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Valid 10-digit Indian mobile number is required.',
      });
    }

    if (!studentClass) {
      return createJsonResponse({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Class/Standard is required.',
      });
    }

    if (!course) {
      return createJsonResponse({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Interested Course is required.',
      });
    }

    const sheet = getOrCreateEnquiriesSheet();

    // Duplicate protection (same phone + course within DUPLICATE_WINDOW_MINUTES)
    if (isRecentDuplicate(sheet, phone, course)) {
      return createJsonResponse({
        ok: false,
        code: 'DUPLICATE',
        message:
          'A similar enquiry for this mobile number and course was already recorded recently.',
      });
    }

    const now = new Date();
    const enquiryId = generateEnquiryId(now);
    const formattedDateTime = Utilities.formatDate(
      now,
      'Asia/Kolkata',
      'yyyy-MM-dd HH:mm:ss'
    );

    sheet.appendRow([
      enquiryId,
      formattedDateTime,
      studentName,
      parentName,
      phone,
      studentClass,
      course,
      message,
      leadSource,
      'New',
    ]);

    return createJsonResponse({
      ok: true,
      enquiryId: enquiryId,
      message: 'Enquiry saved successfully.',
    });
  } catch (err) {
    return createJsonResponse({
      ok: false,
      code: 'SERVER_ERROR',
      message: 'Failed to process enquiry: ' + (err && err.message ? err.message : String(err)),
    });
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateEnquiriesSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName('Enquiries');
  if (!sheet) {
    sheet = spreadsheet.getSheets()[0];
    sheet.setName('Enquiries');
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(SHEET_HEADERS);
    sheet.getRange(1, 1, 1, SHEET_HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function isRecentDuplicate(sheet, phone, course) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;

  const startRow = Math.max(2, lastRow - 49);
  const numRows = lastRow - startRow + 1;
  const rows = sheet.getRange(startRow, 1, numRows, 7).getValues();
  const cutoff = Date.now() - DUPLICATE_WINDOW_MINUTES * 60 * 1000;

  for (let i = rows.length - 1; i >= 0; i--) {
    const rowDateVal = rows[i][1];
    const rowPhone = String(rows[i][4] || '').trim();
    const rowCourse = String(rows[i][6] || '').trim().toLowerCase();
    const rowTimestamp =
      rowDateVal instanceof Date
        ? rowDateVal.getTime()
        : new Date(String(rowDateVal)).getTime();

    if (
      rowPhone === phone &&
      rowCourse === course.toLowerCase() &&
      !isNaN(rowTimestamp) &&
      rowTimestamp >= cutoff
    ) {
      return true;
    }
  }

  return false;
}

function generateEnquiryId(date) {
  const datePart = Utilities.formatDate(date, 'Asia/Kolkata', 'yyyyMMdd');
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return 'NCC-' + datePart + '-' + randomPart;
}

function normalizeMobile(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.indexOf('91') === 0) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.indexOf('0') === 0) {
    return digits.slice(1);
  }
  return digits;
}

function sanitizeText(value, maxLength) {
  let str = String(value || '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim();

  // Prevent spreadsheet formula injection
  if (/^[=+\-@]/.test(str)) {
    str = "'" + str;
  }

  if (str.length > maxLength) {
    str = str.slice(0, maxLength);
  }

  return str;
}

function createJsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}
