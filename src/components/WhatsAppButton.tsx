import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';

interface WhatsAppButtonProps {
  variant?: 'floating' | 'inline';
  label?: string;
  customMessage?: string;
  className?: string;
}

export function WhatsAppButton({
  variant = 'floating',
  label = 'Enquire on WhatsApp',
  customMessage,
  className = '',
}: WhatsAppButtonProps) {
  const [showNotice, setShowNotice] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(customMessage);

  if (variant === 'inline') {
    if (whatsappUrl) {
      return (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#166534] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#14532D] ${className}`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{label}</span>
        </a>
      );
    }

    return (
      <div className="inline-flex flex-col items-start gap-2">
        <button
          type="button"
          onClick={() => setShowNotice((prev) => !prev)}
          className={`inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-700/30 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 ${className}`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{label}</span>
        </button>
        {showNotice && (
          <div className="max-w-sm rounded-xl border border-[#E6E2DA] bg-white p-3.5 text-xs text-[#4E5B73] shadow-md">
            <p className="font-semibold text-[#162660]">WhatsApp Number Not Added Yet</p>
            <p className="mt-1 leading-relaxed">
              Add <code className="rounded bg-[#FAF9F7] px-1 py-0.5 text-[#162660]">VITE_WHATSAPP_NUMBER</code> in{' '}
              <code className="rounded bg-[#FAF9F7] px-1 py-0.5 text-[#162660]">.env</code> to link directly to your centre’s WhatsApp desk, or use the{' '}
              <Link to="/admissions" className="font-semibold text-[#162660] underline">
                Admission Enquiry form
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    );
  }

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nico Coaching Classes on WhatsApp"
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full bg-[#166534] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#14532D] md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>WhatsApp Enquiry</span>
      </a>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-2 md:flex">
      {showNotice && (
        <div
          role="dialog"
          aria-label="WhatsApp integration configuration notice"
          className="w-72 rounded-xl border border-[#E6E2DA] bg-white p-4 text-xs text-[#4E5B73] shadow-xl sm:w-80"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="font-heading text-sm font-bold text-[#162660]">
              WhatsApp Number Pending
            </p>
            <button
              type="button"
              onClick={() => setShowNotice(false)}
              aria-label="Close WhatsApp notice"
              className="rounded-lg p-1 text-[#4E5B73] hover:bg-[#FAF9F7] hover:text-[#162660]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 leading-relaxed">
            Add <code className="rounded bg-[#FAF9F7] px-1 py-0.5 text-[#162660]">VITE_WHATSAPP_NUMBER</code>{' '}
            to activate direct WhatsApp messages, or submit the enquiry form online.
          </p>
          <div className="mt-3">
            <Link
              to="/admissions"
              onClick={() => setShowNotice(false)}
              className="inline-flex items-center justify-center rounded-lg bg-[#162660] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0F1B47]"
            >
              Open Admission Form
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setShowNotice((prev) => !prev)}
        aria-label="WhatsApp Enquiry Information"
        aria-expanded={showNotice}
        className="inline-flex items-center gap-2 rounded-full bg-[#162660] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#0F1B47]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
