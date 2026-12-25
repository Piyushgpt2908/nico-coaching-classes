import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  headline?: string;
  text?: string;
  buttonLabel?: string;
  buttonTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CTASection({
  headline = 'Enquire about Thane batches & timings.',
  text = 'Meet the subject desk, review syllabus coverage and printed notes, and confirm an available batch.',
  buttonLabel = 'Enquire Now',
  buttonTo = '/admissions',
  secondaryLabel,
  secondaryTo,
}: CTASectionProps) {
  return (
    <section className="py-14 sm:py-16">
      <div className="section-container">
        <div className="rounded-2xl bg-[#162660] px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-heading text-2xl font-bold leading-snug text-white sm:text-3xl">
              {headline}
            </h2>
            <p className="text-sm leading-relaxed text-[#D0E6FD] sm:text-base">{text}</p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link
              to={buttonTo}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#162660] transition-colors hover:bg-[#D0E6FD]"
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {secondaryLabel && secondaryTo && (
              <Link
                to={secondaryTo}
                className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
