import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, GraduationCap, UserRound, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DemoBanner } from '../components/DemoBanner';
import { CTASection } from '../components/CTASection';
import {
  CURRENT_RESULT_YEAR,
  getResultCategoryBlock,
  getStudentResultsByCategory,
  RESULT_YEARS,
} from '../data/results';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { NotFound } from './NotFound';

export function CategoryResults() {
  const { category } = useParams<{ category: string }>();
  const block = getResultCategoryBlock(category);
  const [selectedYear, setSelectedYear] = useState<number>(CURRENT_RESULT_YEAR);
  const [openMarksIds, setOpenMarksIds] = useState<Record<string, boolean>>({});

  usePageMetadata({
    title: block?.seoTitle ?? 'Results Category Not Found | Nico Coaching Classes',
    description:
      block?.seoDescription ??
      'Browse student results at Nico Coaching Classes in Thane, Maharashtra.',
    canonicalPath: block ? `/results/${block.slug}` : '/results',
    robots: block ? 'index, follow' : 'noindex, follow',
    breadcrumbs: block
      ? [
          { name: 'Home', path: '/' },
          { name: 'Results', path: '/results' },
          { name: `${block.code} (${selectedYear})` },
        ]
      : undefined,
  });

  useEffect(() => {
    setSelectedYear(CURRENT_RESULT_YEAR);
    setOpenMarksIds({});
  }, [category]);

  if (!block) {
    return <NotFound />;
  }

  const students = getStudentResultsByCategory(block.slug, selectedYear);

  const toggleCardMarks = (studentId: string) => {
    setOpenMarksIds((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }));
  };

  return (
    <>
      <PageHeader
        badge={`${block.code} · Year ${selectedYear}`}
        title={`${block.title} Results (75%–100%)`}
        description="Click any student photo to reveal all subject marks inside that card."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Results', to: '/results' },
          { label: block.code },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="section-container space-y-6">
          <DemoBanner
            title="Illustrative Student Result Samples"
            message="Student photos, percentages (75%–100%), school/college names, and subject marks below are demo samples. Replace with verified student records in src/data/results.ts."
          />

          {/* Year Filter (2015–2026) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-[#4E5B73]">
              Showing {students.length} {students.length === 1 ? 'student' : 'students'} (75%–100%)
              for <span className="font-semibold text-[#162660]">{selectedYear}</span>
            </p>

            <div className="flex items-center gap-2.5">
              <label
                htmlFor="result-year-filter"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162660]"
              >
                <Calendar className="h-4 w-4 text-[#162660]" aria-hidden="true" />
                Year:
              </label>
              <select
                id="result-year-filter"
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(Number(e.target.value));
                  setOpenMarksIds({});
                }}
                className="rounded-lg border border-[#E6E2DA] bg-white px-3.5 py-2 text-sm font-semibold text-[#162660] focus:border-[#162660]"
              >
                {RESULT_YEARS.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Student Cards */}
          {students.length === 0 ? (
            <div className="rounded-xl border border-[#E6E2DA] bg-white p-10 text-center">
              <p className="font-heading text-lg font-bold text-[#162660]">
                No verified records added for {selectedYear} yet
              </p>
              <p className="mt-1 text-sm text-[#4E5B73]">
                Add {selectedYear} student entries in{' '}
                <code className="rounded bg-[#FAF9F7] px-1.5 py-0.5 text-xs text-[#162660]">
                  src/data/results.ts
                </code>{' '}
                or switch back to {CURRENT_RESULT_YEAR}.
              </p>
              <button
                type="button"
                onClick={() => setSelectedYear(CURRENT_RESULT_YEAR)}
                className="mt-4 rounded-lg bg-[#162660] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F1B47]"
              >
                Show {CURRENT_RESULT_YEAR} Results
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {students.map((student) => {
                const isMarksOpen = Boolean(openMarksIds[student.id]);
                return (
                  <article
                    key={student.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#E6E2DA] bg-white transition-colors hover:border-[#162660]/45"
                  >
                    {/* Student Photo + In-Card Blurred Small Marks Overlay */}
                    <div className="relative h-64 w-full overflow-hidden bg-[#FAF9F7]">
                      <button
                        type="button"
                        onClick={() => toggleCardMarks(student.id)}
                        aria-expanded={isMarksOpen}
                        aria-label={
                          isMarksOpen
                            ? `Hide subject marks for ${student.studentName}`
                            : `Click photo to view subject marks for ${student.studentName}`
                        }
                        className="relative flex h-full w-full flex-col items-center justify-center text-center focus-visible:outline-offset-[-2px]"
                      >
                        <div
                          className={`flex h-full w-full flex-col items-center justify-center transition-all duration-200 ${
                            isMarksOpen ? 'scale-105 blur-md' : 'group-hover:scale-[1.02]'
                          }`}
                        >
                          {student.photoUrl ? (
                            <img
                              src={student.photoUrl}
                              alt={`${student.studentName} portrait`}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center p-6">
                              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#E6E2DA] bg-white text-[#162660] shadow-xs">
                                <UserRound className="h-9 w-9 text-[#162660]" aria-hidden="true" />
                              </div>
                              <span className="mt-3 text-xs font-semibold text-[#4E5B73]">
                                [Student Photo Slot · {student.initials}]
                              </span>
                            </div>
                          )}
                        </div>
                      </button>

                      {/* Small Marks Card over Blurred Photo */}
                      {isMarksOpen && (
                        <div
                          className="absolute inset-0 flex items-center justify-center bg-[#162660]/45 p-3 backdrop-blur-sm"
                          onClick={() => toggleCardMarks(student.id)}
                        >
                          <div
                            className="max-h-full w-full overflow-y-auto rounded-lg border border-[#E6E2DA] bg-white/95 p-3.5 shadow-lg backdrop-blur-xs"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="mb-2 flex items-center justify-between gap-2 border-b border-[#E6E2DA] pb-2">
                              <span className="text-xs font-bold uppercase tracking-wider text-[#162660]">
                                Subject Marks
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleCardMarks(student.id)}
                                aria-label="Close subject marks"
                                className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[#E6E2DA] text-[#162660] hover:bg-[#FAF9F7]"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <ul className="space-y-1.5 text-xs">
                              {student.subjectMarks.map((row) => (
                                <li
                                  key={row.subject}
                                  className="flex items-center justify-between gap-2"
                                >
                                  <span className="truncate text-[#162660]">{row.subject}</span>
                                  <span className="shrink-0 font-bold text-[#162660]">
                                    {row.marksObtained}
                                    <span className="font-normal text-[#4E5B73]">
                                      /{row.maxMarks}
                                    </span>
                                  </span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-2 flex items-center justify-between border-t border-[#E6E2DA] pt-1.5 text-xs font-bold text-[#162660]">
                              <span>Total</span>
                              <span>
                                {student.subjectMarks.reduce((sum, r) => sum + r.marksObtained, 0)}/
                                {student.subjectMarks.reduce((sum, r) => sum + r.maxMarks, 0)}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Below Photo: Percentage & School / College Name */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-heading text-2xl font-bold text-[#162660]">
                          {student.scoreLabel}
                        </p>
                        <span className="rounded-md bg-[#D0E6FD]/45 px-2 py-0.5 text-[11px] font-bold text-[#162660]">
                          {student.year}
                        </span>
                      </div>

                      <h2 className="mt-1.5 font-heading text-lg font-bold text-[#162660]">
                        {student.studentName}
                      </h2>

                      <div className="mt-2 flex items-start gap-2 border-t border-[#E6E2DA] pt-3 text-xs text-[#4E5B73] sm:text-sm">
                        <GraduationCap
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#162660]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-semibold text-[#162660]">{student.institutionName}</p>
                          <p className="text-xs text-[#4E5B73]">{student.standardOrStream}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
