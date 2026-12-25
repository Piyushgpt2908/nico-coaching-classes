import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import { enquiryCourseOptions } from '../data/courses';
import {
  submitEnquiry,
  validateEnquiry,
  type EnquiryResponse,
  type ValidationErrors,
} from '../services/enquiryService';

interface EnquiryFormProps {
  defaultCourse?: string;
  leadSource?: string;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
  compact?: boolean;
}

const classStandardOptions = [
  'Class 1st–4th',
  'Class 5th',
  'Class 6th',
  'Class 7th',
  'Class 8th',
  'Class 9th',
  'Class 10th (SSC)',
  'Class 11th (HSC Science)',
  'Class 11th (HSC Commerce)',
  'Class 12th (HSC Science)',
  'Class 12th (HSC Commerce)',
  'NEET / JEE Aspirant',
  'FY / SY / TY B.Com',
  'CA Foundation / Intermediate',
];

export function EnquiryForm({
  defaultCourse = '',
  leadSource = 'Website Admission Form',
  heading = 'Admission Enquiry Form',
  subheading = 'Share the student’s academic details below. Our academic desk will respond with suitable course and batch guidance.',
  submitLabel = 'Submit Admission Enquiry',
  compact = false,
}: EnquiryFormProps) {
  const formOpenedAtRef = useRef<number>(Date.now());

  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [course, setCourse] = useState(defaultCourse);
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<EnquiryResponse | null>(null);

  useEffect(() => {
    if (defaultCourse) {
      setCourse(defaultCourse);
    }
  }, [defaultCourse]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmissionResult(null);

    const payload = {
      studentName,
      parentName,
      phone,
      studentClass,
      course,
      message,
      leadSource,
      consentAccepted,
      honeypot,
      formOpenedAt: formOpenedAtRef.current,
    };

    const validationErrors = validateEnquiry(payload);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    const result = await submitEnquiry(payload);
    setIsSubmitting(false);
    setSubmissionResult(result);

    if (result.ok) {
      setStudentName('');
      setParentName('');
      setPhone('');
      setStudentClass('');
      setCourse(defaultCourse);
      setMessage('');
      setConsentAccepted(false);
      setErrors({});
      formOpenedAtRef.current = Date.now();
    }
  };

  const clearFieldError = (field: keyof ValidationErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div
      className={`rounded-xl border border-[#E6E2DA] bg-white shadow-xs ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className={compact ? 'mb-4' : 'mb-6'}>
        <h2
          className={`font-heading font-bold text-[#162660] ${
            compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {heading}
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-[#4E5B73]">{subheading}</p>
      </div>

      {/* Backend Response Banner */}
      {submissionResult && (
        <div
          role={submissionResult.ok ? 'status' : 'alert'}
          className={`mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
            submissionResult.ok
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : submissionResult.statusCode === 'NOT_CONFIGURED'
                ? 'border-amber-200 bg-amber-50 text-amber-900'
                : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          {submissionResult.ok ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          ) : submissionResult.statusCode === 'NOT_CONFIGURED' ? (
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          )}
          <div>
            <p className="font-semibold">
              {submissionResult.ok
                ? 'Enquiry Submitted Successfully'
                : submissionResult.statusCode === 'NOT_CONFIGURED'
                  ? 'Backend Configuration Required'
                  : 'Unable to Submit Enquiry'}
            </p>
            <p className="mt-1 leading-relaxed">{submissionResult.message}</p>
            {submissionResult.ok && submissionResult.enquiryId && (
              <p className="mt-1.5 text-xs font-medium">
                Reference ID: <span className="font-mono">{submissionResult.enquiryId}</span>
              </p>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-3' : 'space-y-5'}>
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`website-${leadSource}`}>Leave this field empty</label>
          <input
            id={`website-${leadSource}`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`studentName-${leadSource}`}
              className="block text-sm font-medium text-[#162660]"
            >
              Student Name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id={`studentName-${leadSource}`}
              name="studentName"
              type="text"
              required
              autoComplete="name"
              placeholder="Enter student full name"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                clearFieldError('studentName');
              }}
              aria-invalid={Boolean(errors.studentName)}
              aria-describedby={errors.studentName ? `studentName-err-${leadSource}` : undefined}
              className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-[#162660] placeholder:text-[#4E5B73]/80 transition-colors sm:text-sm ${
                errors.studentName
                  ? 'border-red-400 focus:border-red-500'
                  : 'border-[#E6E2DA] focus:border-[#162660]'
              }`}
            />
            {errors.studentName && (
              <p id={`studentName-err-${leadSource}`} className="mt-1 text-xs text-red-600">
                {errors.studentName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`parentName-${leadSource}`}
              className="block text-sm font-medium text-[#162660]"
            >
              Parent / Guardian Name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id={`parentName-${leadSource}`}
              name="parentName"
              type="text"
              required
              placeholder="Enter parent or guardian name"
              value={parentName}
              onChange={(e) => {
                setParentName(e.target.value);
                clearFieldError('parentName');
              }}
              aria-invalid={Boolean(errors.parentName)}
              aria-describedby={errors.parentName ? `parentName-err-${leadSource}` : undefined}
              className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-[#162660] placeholder:text-[#4E5B73]/80 transition-colors sm:text-sm ${
                errors.parentName
                  ? 'border-red-400 focus:border-red-500'
                  : 'border-[#E6E2DA] focus:border-[#162660]'
              }`}
            />
            {errors.parentName && (
              <p id={`parentName-err-${leadSource}`} className="mt-1 text-xs text-red-600">
                {errors.parentName}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`phone-${leadSource}`}
              className="block text-sm font-medium text-[#162660]"
            >
              Mobile Number (India) <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id={`phone-${leadSource}`}
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                clearFieldError('phone');
              }}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `phone-err-${leadSource}` : undefined}
              className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-[#162660] placeholder:text-[#4E5B73]/80 transition-colors sm:text-sm ${
                errors.phone
                  ? 'border-red-400 focus:border-red-500'
                  : 'border-[#E6E2DA] focus:border-[#162660]'
              }`}
            />
            {errors.phone && (
              <p id={`phone-err-${leadSource}`} className="mt-1 text-xs text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`studentClass-${leadSource}`}
              className="block text-sm font-medium text-[#162660]"
            >
              Class / Standard <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id={`studentClass-${leadSource}`}
              name="studentClass"
              required
              value={studentClass}
              onChange={(e) => {
                setStudentClass(e.target.value);
                clearFieldError('studentClass');
              }}
              aria-invalid={Boolean(errors.studentClass)}
              aria-describedby={errors.studentClass ? `studentClass-err-${leadSource}` : undefined}
              className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-[#162660] transition-colors sm:text-sm ${
                errors.studentClass
                  ? 'border-red-400 focus:border-red-500'
                  : 'border-[#E6E2DA] focus:border-[#162660]'
              }`}
            >
              <option value="">Select class / standard</option>
              {classStandardOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.studentClass && (
              <p id={`studentClass-err-${leadSource}`} className="mt-1 text-xs text-red-600">
                {errors.studentClass}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor={`course-${leadSource}`}
            className="block text-sm font-medium text-[#162660]"
          >
            Interested Course <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select
            id={`course-${leadSource}`}
            name="course"
            required
            value={course}
            onChange={(e) => {
              setCourse(e.target.value);
              clearFieldError('course');
            }}
            aria-invalid={Boolean(errors.course)}
            aria-describedby={errors.course ? `course-err-${leadSource}` : undefined}
            className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-[#162660] transition-colors sm:text-sm ${
              errors.course
                ? 'border-red-400 focus:border-red-500'
                : 'border-[#E6E2DA] focus:border-[#162660]'
            }`}
          >
            <option value="">Select an interested course</option>
            {enquiryCourseOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.course && (
            <p id={`course-err-${leadSource}`} className="mt-1 text-xs text-red-600">
              {errors.course}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`message-${leadSource}`}
            className="block text-sm font-medium text-[#162660]"
          >
            Message <span className="text-xs font-normal text-[#4E5B73]">(Optional)</span>
          </label>
          <textarea
            id={`message-${leadSource}`}
            name="message"
            rows={compact ? 1 : 3}
            maxLength={1000}
            placeholder={compact ? 'Preferred board or question (optional)' : 'Share preferred board, subjects, or questions for our academic team'}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              clearFieldError('message');
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `message-err-${leadSource}` : undefined}
            className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-[#162660] placeholder:text-[#4E5B73]/80 transition-colors sm:text-sm ${
              errors.message
                ? 'border-red-400 focus:border-red-500'
                : 'border-[#E6E2DA] focus:border-[#162660]'
            }`}
          />
          {errors.message && (
            <p id={`message-err-${leadSource}`} className="mt-1 text-xs text-red-600">
              {errors.message}
            </p>
          )}
        </div>

        <div className="rounded-lg border border-[#E6E2DA] bg-[#FAF9F7] p-3.5">
          <div className="flex items-start gap-2.5">
            <input
              id={`consent-${leadSource}`}
              name="consentAccepted"
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => {
                setConsentAccepted(e.target.checked);
                clearFieldError('consentAccepted');
              }}
              aria-invalid={Boolean(errors.consentAccepted)}
              className="mt-0.5 h-4 w-4 rounded border-[#E6E2DA] text-[#162660]"
            />
            <label
              htmlFor={`consent-${leadSource}`}
              className="text-xs leading-relaxed text-[#4E5B73]"
            >
              {compact ? (
                <>
                  <span className="font-semibold text-[#162660]">Consent:</span> I authorize Nico
                  Coaching Classes to contact me by phone or WhatsApp for this admission enquiry.
                </>
              ) : (
                <>
                  <span className="font-semibold text-[#162660]">Privacy Notice &amp; Consent:</span>{' '}
                  I authorize Nico Coaching Classes to contact me by phone or WhatsApp solely for
                  admission guidance and academic enquiry follow-up. Submitted details are stored in
                  the institute’s enquiry register only when the Google Sheets backend is
                  configured.
                </>
              )}
            </label>
          </div>
          {errors.consentAccepted && (
            <p className="mt-1.5 text-xs text-red-600">{errors.consentAccepted}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#162660] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F1B47] disabled:cursor-not-allowed disabled:opacity-70 ${
            compact ? '' : 'sm:w-auto'
          }`}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              {submitLabel}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
