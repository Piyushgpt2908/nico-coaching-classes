import { useState } from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FacultyCard } from '../components/FacultyCard';
import { DemoBanner } from '../components/DemoBanner';
import { CTASection } from '../components/CTASection';
import {
  facultyData,
  facultyFilterCategories,
  type FacultyCategoryFilter,
} from '../data/faculty';
import { seoMetadata } from '../data/seoMetadata';
import { usePageMetadata } from '../hooks/usePageMetadata';

export function Faculty() {
  const [selectedCategory, setSelectedCategory] = useState<FacultyCategoryFilter>('All');

  usePageMetadata({
    ...seoMetadata.faculty,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Faculty' },
    ],
  });

  const filteredFaculty =
    selectedCategory === 'All'
      ? facultyData
      : facultyData.filter((member) => member.categories.includes(selectedCategory));

  const getCategoryCount = (category: FacultyCategoryFilter) =>
    category === 'All'
      ? facultyData.length
      : facultyData.filter((member) => member.categories.includes(category)).length;

  return (
    <>
      <PageHeader
        badge="Faculty Directory"
        title="Subject Teachers"
        description="Filter teachers by course category across 1–9, SSC, HSC, NEET, JEE, B.Com, and CA."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Faculty' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="section-container space-y-8">
          <DemoBanner
            title="Teacher Credentials Pending"
            message="Each card below shows [PLACEHOLDER] fields instead of invented names, degrees, or years of experience. Fill in verified teacher bios in src/data/faculty.ts."
          />

          <div className="rounded-2xl border border-[#E6E2DA] bg-white p-4 sm:px-5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4E5B73]">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#162660]" aria-hidden="true" />
                Department / Stream
              </span>
              <div className="flex items-center gap-3 text-xs">
                <span className="font-medium text-[#4E5B73]">
                  Showing{' '}
                  <strong className="font-bold text-[#162660]">{filteredFaculty.length}</strong> of{' '}
                  {facultyData.length}
                </span>
                {selectedCategory !== 'All' && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('All')}
                    className="inline-flex items-center gap-1 rounded-full bg-[#D0E6FD]/45 px-2.5 py-0.5 text-[11px] font-bold text-[#162660] transition-colors hover:bg-[#162660] hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div
              role="group"
              aria-label="Filter faculty by course category"
              className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0"
            >
              {facultyFilterCategories.map((category) => {
                const active = selectedCategory === category;
                const count = getCategoryCount(category);
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-95 sm:text-sm ${
                      active
                        ? 'bg-[#162660] text-white shadow-xs'
                        : 'border border-[#E6E2DA] bg-[#FAF9F7] text-[#162660] hover:border-[#162660]/40 hover:bg-[#D0E6FD]/35'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        active ? 'text-[#D0E6FD]' : 'text-[#4E5B73]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredFaculty.map((member) => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
