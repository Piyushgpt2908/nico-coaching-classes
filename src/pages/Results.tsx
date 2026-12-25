import { Link } from 'react-router-dom';
import { ArrowRight, Award } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DemoBanner } from '../components/DemoBanner';
import { CTASection } from '../components/CTASection';
import {
  CURRENT_RESULT_YEAR,
  getStudentResultsByCategory,
  resultCategoryBlocks,
} from '../data/results';
import { seoMetadata } from '../data/seoMetadata';
import { usePageMetadata } from '../hooks/usePageMetadata';

export function Results() {
  usePageMetadata({
    ...seoMetadata.results,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Results' },
    ],
  });

  return (
    <>
      <PageHeader
        badge={`Academic Year ${CURRENT_RESULT_YEAR}`}
        title="Results by Course Category"
        description="Select a category block below to open achievers scoring between 75% and 100%, filterable from 2015 to 2026."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Results' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="section-container space-y-8">
          <DemoBanner
            title="Demo Result Data – Replace With Verified Records"
            message="All student entries, scores, and school/college names inside each category are illustrative demo samples. Update src/data/results.ts with verified student photos and marksheets."
          />

          {/* Big Clickable Category Blocks */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resultCategoryBlocks.map((block, index) => {
              const count = getStudentResultsByCategory(block.slug, CURRENT_RESULT_YEAR).length;
              const isFeaturedSpan = index === 0;
              return (
                <Link
                  key={block.slug}
                  to={`/results/${block.slug}`}
                  className={`group flex flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-white p-7 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#162660]/50 hover:shadow-md ${
                    isFeaturedSpan ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex rounded-md bg-[#D0E6FD]/45 px-3 py-1 text-xs font-bold tracking-wide text-[#162660]">
                        {block.currentYear} · 75%–100%
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF9F7] text-[#162660] ring-1 ring-[#E6E2DA] transition-colors group-hover:bg-[#162660] group-hover:text-white">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="mt-5 font-heading text-4xl font-bold tracking-tight text-[#162660] sm:text-5xl">
                      {block.code}
                    </p>
                    <h2 className="mt-1 font-heading text-xl font-bold text-[#162660]">
                      {block.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E5B73]">
                      {block.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E6E2DA] pt-4 text-sm font-semibold text-[#162660]">
                    <span>
                      View {count} {count === 1 ? 'Student' : 'Students'} (75%–100%)
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
