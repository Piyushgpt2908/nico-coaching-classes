import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Award, BookOpen, MessageCircle, Send, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';

export function MobileActionBar() {
  const [showWaNotice, setShowWaNotice] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E6E2DA] bg-white shadow-lg md:hidden">
      {showWaNotice && !whatsappUrl && (
        <div
          role="dialog"
          aria-label="WhatsApp number pending notice"
          className="mx-3 mb-2 rounded-xl border border-[#E6E2DA] bg-white p-3.5 text-xs text-[#4E5B73] shadow-xl"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-heading text-sm font-bold text-[#162660]">WhatsApp Number Pending</p>
            <button
              type="button"
              onClick={() => setShowWaNotice(false)}
              aria-label="Close WhatsApp notice"
              className="rounded-lg p-1 text-[#4E5B73] hover:bg-[#FAF9F7]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1 leading-relaxed">
            Set <code className="rounded bg-[#FAF9F7] px-1 text-[#162660]">VITE_WHATSAPP_NUMBER</code>{' '}
            to activate direct chat, or use the Admission Form.
          </p>
        </div>
      )}

      <nav
        aria-label="Quick mobile actions"
        className="mx-auto grid max-w-md grid-cols-4 items-center gap-1 px-2 py-2"
      >
        <NavLink
          to="/courses"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-semibold transition-transform active:scale-95 ${
              isActive ? 'bg-[#D0E6FD]/45 text-[#162660]' : 'text-[#4E5B73]'
            }`
          }
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Courses</span>
        </NavLink>

        <NavLink
          to="/results"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-semibold transition-transform active:scale-95 ${
              isActive ? 'bg-[#D0E6FD]/45 text-[#162660]' : 'text-[#4E5B73]'
            }`
          }
        >
          <Award className="h-4 w-4" aria-hidden="true" />
          <span>Results</span>
        </NavLink>

        <Link
          to="/admissions"
          className="flex flex-col items-center justify-center gap-0.5 rounded-lg bg-[#162660] py-1.5 text-[11px] font-semibold text-white shadow-xs transition-transform active:scale-95"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Enquire</span>
        </Link>

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-semibold text-[#166534] transition-transform active:scale-95"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setShowWaNotice((prev) => !prev)}
            className="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-semibold text-[#4E5B73] transition-transform active:scale-95"
          >
            <MessageCircle className="h-4 w-4 text-[#166534]" aria-hidden="true" />
            <span>WhatsApp</span>
          </button>
        )}
      </nav>
    </div>
  );
}
