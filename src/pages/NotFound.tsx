import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { seoMetadata } from '../data/seoMetadata';
import { usePageMetadata } from '../hooks/usePageMetadata';

export function NotFound() {
  usePageMetadata(seoMetadata.notFound);

  return (
    <section className="py-20 sm:py-28">
      <div className="section-container">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#E6E2DA] bg-white p-8 text-center sm:p-12">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#D0E6FD]/45 text-[#162660]">
            <BookOpen className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#4E5B73]">
            Error 404
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#162660]">Page Not Found</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4E5B73] sm:text-base">
            That link does not match a page on this site. Go back home or open the course list.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#162660] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F1B47]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Home
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center justify-center rounded-lg border border-[#E6E2DA] bg-white px-5 py-3 text-sm font-semibold text-[#162660] transition-colors hover:bg-[#FAF9F7]"
            >
              Courses
            </Link>
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center rounded-lg border border-[#E6E2DA] bg-white px-5 py-3 text-sm font-semibold text-[#162660] transition-colors hover:bg-[#FAF9F7]"
            >
              Admission Enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
