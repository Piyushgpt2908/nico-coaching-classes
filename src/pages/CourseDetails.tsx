import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { CTASection } from '../components/CTASection';
import { coursesData, getCourseBySlug } from '../data/courses';
import { siteConfig } from '../data/siteConfig';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { NotFound } from './NotFound';

export function CourseDetails() {
  const { slug } = useParams<{ slug: string }>();
  const course = getCourseBySlug(slug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const courseStructuredData = useMemo(() => {
    if (!course) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: course.title,
      description: course.seo.description,
      provider: {
        '@type': 'EducationalOrganization',
        name: siteConfig.brandName,
        address: {
          '@type': 'PostalAddress',
          addressLocality: siteConfig.location.area,
          addressRegion: siteConfig.location.state,
          addressCountry: 'IN',
        },
      },
    };
  }, [course]);

  usePageMetadata({
    title: course?.seo.title ?? 'Course Not Found | Nico Coaching Classes',
    description:
      course?.seo.description ??
      'Browse courses at Nico Coaching Classes in Thane, Maharashtra.',
    canonicalPath: course ? `/courses/${course.slug}` : '/courses',
    robots: course ? 'index, follow' : 'noindex, follow',
    breadcrumbs: course
      ? [
          { name: 'Home', path: '/' },
          { name: 'Courses', path: '/courses' },
          { name: course.shortTitle },
        ]
      : undefined,
    structuredData: courseStructuredData,
  });

  if (!course) {
    return <NotFound />;
  }

  const relatedCourses = coursesData.filter((c) => c.slug !== course.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        badge={course.levelLabel}
        title={course.title}
        description={course.shortDescription}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Courses', to: '/courses' },
          { label: course.shortTitle },
        ]}
      />

      <section className="py-10 sm:py-12">
        <div className="section-container space-y-6">
          {/* Band 1: Overview + Who Should Join + Image */}
          <div className="grid gap-6 rounded-xl border border-[#E6E2DA] bg-white p-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#162660] sm:text-2xl">
                  Batch Overview
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4E5B73] sm:text-base">
                  {course.detail.introduction}
                </p>
              </div>

              <div className="border-t border-[#E6E2DA] pt-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4E5B73]">
                  Who Should Join
                </p>
                <ul className="mt-2 space-y-1.5">
                  {course.detail.suitableFor.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#162660]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#162660]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to={`/admissions?course=${encodeURIComponent(course.enquiryCourseOption)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#162660] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F1B47]"
                >
                  Enquire for This Batch
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  variant="inline"
                  label="Ask on WhatsApp"
                  customMessage={course.whatsappMessage}
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-16/10 overflow-hidden rounded-lg border border-[#E6E2DA] bg-[#FAF9F7]">
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  decoding="async"
                  className="h-full w-full object-cover"
                  width={800}
                  height={500}
                />
              </div>
            </div>
          </div>

          {/* Band 2: Subjects/Exams + Method & Tests */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E6E2DA] bg-white p-6 lg:col-span-7">
              <h2 className="font-heading text-xl font-bold text-[#162660]">
                {course.detail.coverageTitle}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.detail.coverageDetails.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-lg border border-[#E6E2DA] bg-[#FAF9F7] p-4"
                  >
                    <h3 className="font-heading text-base font-bold text-[#162660]">{item.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4E5B73] sm:text-sm">
                      {item.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E6E2DA] bg-white p-6 lg:col-span-5">
              <h2 className="font-heading text-xl font-bold text-[#162660]">
                Teaching &amp; Tests
              </h2>
              <ol className="mt-4 space-y-2.5">
                {course.detail.methodology.map((step, idx) => (
                  <li key={step.title} className="text-sm">
                    <span className="font-bold text-[#162660]">0{idx + 1}.</span>{' '}
                    <span className="font-semibold text-[#162660]">{step.title}:</span>{' '}
                    <span className="text-[#4E5B73]">{step.description}</span>
                  </li>
                ))}
              </ol>

              <ul className="mt-4 space-y-1.5 border-t border-[#E6E2DA] pt-4">
                {course.detail.assessmentApproach.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs text-[#162660] sm:text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#162660]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Band 3: FAQs + Related Courses */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E6E2DA] bg-white p-6 lg:col-span-7">
              <h2 className="font-heading text-xl font-bold text-[#162660]">Common Questions</h2>
              <div className="mt-4 divide-y divide-[#E6E2DA]">
                {course.detail.faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div key={faq.question} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left font-heading text-sm font-bold text-[#162660] sm:text-base"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#162660] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4E5B73]">{faq.answer}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E6E2DA] bg-white p-6 lg:col-span-5">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#162660]">
                  Other Batches in Thane
                </h2>
                <div className="mt-3 space-y-2">
                  {relatedCourses.map((related) => (
                    <Link
                      key={related.slug}
                      to={`/courses/${related.slug}`}
                      className="flex items-center justify-between rounded-lg border border-[#E6E2DA] bg-[#FAF9F7] px-3.5 py-2.5 text-sm transition-colors hover:border-[#162660]/45"
                    >
                      <span className="font-semibold text-[#162660]">{related.shortTitle}</span>
                      <span className="rounded bg-[#D0E6FD]/45 px-2 py-0.5 text-xs font-bold text-[#162660]">
                        {related.categoryTag}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 border-t border-[#E6E2DA] pt-3.5 text-xs font-semibold sm:text-sm">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-1.5 text-[#162660] hover:text-[#0F1B47]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  All Courses
                </Link>
                <Link to="/resources" className="text-[#162660] underline-offset-2 hover:underline">
                  Study Resources →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline={`Enquire about ${course.shortTitle} in Thane`}
        text="Check open batch timings, syllabus schedule, and printed study material before enrolling."
        buttonLabel="Enquire for This Batch"
        buttonTo={`/admissions?course=${encodeURIComponent(course.enquiryCourseOption)}`}
      />
    </>
  );
}
