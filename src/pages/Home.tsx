import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { Hero } from '../components/Hero';
import { CourseCard } from '../components/CourseCard';
import { FacultyCard } from '../components/FacultyCard';
import { CTASection } from '../components/CTASection';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { coursesData } from '../data/courses';
import { facultyData } from '../data/faculty';
import { resultCategoryBlocks } from '../data/results';
import { siteConfig } from '../data/siteConfig';
import { seoMetadata } from '../data/seoMetadata';
import { usePageMetadata } from '../hooks/usePageMetadata';

const weeklyRoutine = [
  {
    step: '01',
    title: 'Board-First Lecture',
    detail: 'Concepts worked step-by-step on the board.',
    takeaway: 'Every theorem, derivation, and ledger format is built from first principles before shortcuts.',
  },
  {
    step: '02',
    title: 'Printed Practice Sheet',
    detail: 'Graded homework, past board, and MCQ drills.',
    takeaway: 'Students leave each chapter with printed practice sets instead of wasting lecture time copying.',
  },
  {
    step: '03',
    title: 'Weekly Written Test',
    detail: 'Checked for step-marking, diagrams, and accuracy.',
    takeaway: 'Regular written papers catch calculation slips and weak chapters early in the term.',
  },
  {
    step: '04',
    title: 'Doubt & Parent Check',
    detail: 'Same-week doubt review and regular marks updates.',
    takeaway: 'Doubts are resolved after class and parents stay updated on attendance and test marks.',
  },
];

export function Home() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: siteConfig.brandName,
      description: siteConfig.seo.defaultDescription,
      url: siteConfig.seo.siteUrl,
      address: {
        '@type': 'PostalAddress',
        addressLocality: siteConfig.location.area,
        addressRegion: siteConfig.location.state,
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'Place',
        name: 'Thane, Maharashtra',
      },
    }),
    [],
  );

  usePageMetadata({
    ...seoMetadata.home,
    structuredData,
  });

  return (
    <>
      {/* 1. HERO + QUICK ENQUIRY */}
      <Hero />

      {/* 2. PROGRAMME INDEX (NO REPEATED STOCK PHOTOS) */}
      <section id="courses" className="border-b border-[#E6E2DA] bg-white py-10 sm:py-12">
        <div className="section-container">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-xl space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4E5B73]">
                Courses in Thane
              </span>
              <h2 className="font-heading text-2xl font-bold text-[#162660] sm:text-3xl">
                Tuition &amp; Coaching Batches in Thane
              </h2>
              <p className="text-sm text-[#4E5B73]">
                Click any batch for subjects &amp; FAQs, or view{' '}
                <Link
                  to="/courses"
                  className="font-semibold text-[#162660] underline underline-offset-2 hover:text-[#0F1B47]"
                >
                  MHT-CET, B.Com, CA &amp; Foundation
                </Link>
                .
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162660] hover:text-[#0F1B47]"
            >
              View All {coursesData.length} Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#162660] sm:hidden">
            <span>Swipe courses →</span>
          </div>
          <div className="no-scrollbar -mx-4 mt-2 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
            {coursesData
              .filter((c) =>
                ['classes-1-to-9', 'ssc-coaching', 'hsc-coaching', 'neet-coaching', 'jee-coaching'].includes(
                  c.slug,
                ),
              )
              .map((course) => (
                <div key={course.slug} className="w-[74%] shrink-0 snap-start sm:w-auto">
                  <CourseCard course={course} compact />
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC CLASSROOM ROUTINE (REPLACES GENERIC WELCOME + WHY US + 4-STEP FILLER) */}
      {/* 3. INSIDE A BATCH (CONCISE 2X2 ROUTINE) */}
      <section className="border-b border-[#E6E2DA] bg-[#FAF9F7] py-12 sm:py-14">
        <div className="section-container">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4E5B73]">
                Inside a Batch
              </span>
              <h2 className="font-heading text-2xl font-bold leading-snug text-[#162660] sm:text-3xl">
                How a week runs at the Thane centre
              </h2>
              <p className="text-sm leading-relaxed text-[#4E5B73] sm:text-base">
                Small offline batches focused on daily concept teaching, weekly written tests, and
                timely doubt checks instead of last-minute cramming.
              </p>

              <div className="pt-1">
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E6E2DA] bg-white px-4 py-2.5 text-sm font-semibold text-[#162660] transition-colors hover:border-[#162660]/40 hover:bg-[#D0E6FD]/35"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Textbooks, Notes &amp; Papers
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0">
                {weeklyRoutine.map((item, idx) => {
                  const isActive = activeStepIndex === idx;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      aria-pressed={isActive}
                      className={`w-[78%] shrink-0 snap-start rounded-xl border p-5 text-left transition-all active:scale-[0.98] sm:w-auto ${isActive
                        ? 'border-[#162660] bg-[#D0E6FD]/35 shadow-xs'
                        : 'border-[#E6E2DA] bg-white hover:border-[#162660]/35'
                        }`}
                    >
                      <span className="font-heading text-lg font-bold text-[#162660]">
                        {item.step}
                      </span>
                      <h3 className="mt-1 font-heading text-base font-bold text-[#162660]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4E5B73]">
                        {item.detail}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 rounded-xl border border-[#E6E2DA] bg-white px-4 py-3 text-sm text-[#162660]">
                <span className="font-bold text-[#162660]">
                  Step {weeklyRoutine[activeStepIndex].step}:
                </span>{' '}
                <span className="text-[#4E5B73]">{weeklyRoutine[activeStepIndex].takeaway}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TEACHERS & RECORDS */}
      <section className="py-12 sm:py-14">
        <div className="section-container space-y-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-xl space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4E5B73]">
                Subject Teachers
              </span>
              <h2 className="font-heading text-2xl font-bold text-[#162660] sm:text-3xl">
                Faculty Preview
              </h2>
              <p className="text-sm text-[#4E5B73]">
                Dedicated mentors across 1–9, SSC, HSC, NEET, JEE, B.Com &amp; CA (profiles marked
                Demo await verified bios).
              </p>
            </div>
            <Link
              to="/faculty"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162660] hover:text-[#0F1B47]"
            >
              All Teachers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {facultyData.slice(0, 3).map((member) => (
              <div key={member.id} className="w-[80%] shrink-0 snap-start sm:w-[48%] md:w-auto">
                <FacultyCard member={member} compact />
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E6E2DA] bg-white p-5 sm:p-6 lg:flex-row lg:items-center">
            <div className="space-y-2.5">
              <div>
                <h3 className="font-heading text-lg font-bold text-[#162660]">
                  Results (75%–100%) &amp; Classroom Gallery
                </h3>
                <p className="mt-0.5 text-sm text-[#4E5B73]">
                  Jump straight to a result category or browse centre photo placeholders.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {resultCategoryBlocks.map((block) => (
                  <Link
                    key={block.slug}
                    to={`/results/${block.slug}`}
                    className="rounded-md border border-[#E6E2DA] bg-[#FAF9F7] px-2.5 py-1 text-xs font-semibold text-[#162660] transition-colors hover:border-[#162660]/40 hover:bg-[#D0E6FD]/45"
                  >
                    {block.code}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 lg:shrink-0">
              <Link
                to="/results"
                className="inline-flex items-center justify-center rounded-lg bg-[#162660] px-4 py-2.5 text-sm font-semibold text-white transition-all active:scale-[0.98] hover:bg-[#0F1B47]"
              >
                All Results
              </Link>
              <Link
                to="/resources?tab=gallery"
                className="inline-flex items-center justify-center rounded-lg border border-[#E6E2DA] bg-white px-4 py-2.5 text-sm font-semibold text-[#162660] transition-all active:scale-[0.98] hover:border-[#162660]/40 hover:bg-[#F1E4D1]/40"
              >
                View Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ADMISSION CTA */}
      <CTASection />

      {/* 6. LOCATION AND CONTACT */}
      <section className="border-t border-[#E6E2DA] bg-white py-14 sm:py-16">
        <div className="section-container">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#4E5B73]">
                  Visit the Centre
                </span>
                <h2 className="mt-1 font-heading text-2xl font-bold text-[#162660] sm:text-3xl">
                  Thane Location &amp; Desk
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5B73]">
                  {siteConfig.location.addressNotice}
                </p>
              </div>

              <ul className="space-y-3 border-t border-[#E6E2DA] pt-4 text-sm text-[#162660]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#162660]" aria-hidden="true" />
                  <span>{siteConfig.location.display}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#162660]" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#162660]" aria-hidden="true" />
                  <span className="break-all">{siteConfig.contact.emailPlaceholder}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#162660]" aria-hidden="true" />
                  <span>{siteConfig.contact.officeHoursPlaceholder}</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-3 pt-1">
                <WhatsAppButton variant="inline" label="WhatsApp Enquiry" />
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-lg border border-[#E6E2DA] bg-[#FAF9F7] px-5 py-3 text-sm font-semibold text-[#162660] transition-colors hover:bg-[#F1E4D1]/50"
                >
                  Contact Page
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#E6E2DA] bg-[#FAF9F7]">
                <div className="aspect-16/10 w-full">
                  <iframe
                    title="Thane, Maharashtra Area Map Placeholder"
                    src={siteConfig.location.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E2DA] bg-white px-4 py-3 text-xs text-[#4E5B73]">
                  <span>Thane area preview (update exact pin in siteConfig.ts)</span>
                  <a
                    href={siteConfig.location.googleMapsLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#162660] underline-offset-2 hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
