import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { CourseCard } from '../components/CourseCard';
import { CTASection } from '../components/CTASection';
import { coursesData } from '../data/courses';
import { seoMetadata } from '../data/seoMetadata';
import { usePageMetadata } from '../hooks/usePageMetadata';

export function Courses() {
  usePageMetadata({
    ...seoMetadata.courses,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Courses' },
    ],
  });

  return (
    <>
      <PageHeader
        badge="Course Directory"
        title="Courses &amp; Batches"
        description="Explore batches across 1–9, SSC, HSC, MHT-CET, NEET, JEE, B.Com, CA, and Foundation."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Courses' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="section-container">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {coursesData.map((course) => (
              <CourseCard key={course.slug} course={course} compact />
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-[#E6E2DA] bg-white p-6 text-sm text-[#4E5B73]">
            <p className="font-heading font-bold text-[#162660]">
              Need batch timings or fee structure?
            </p>
            <p className="mt-1 leading-relaxed">
              [PLACEHOLDER: Add your fee sheet or academic-year batch timings here, or ask parents
              to request them via the enquiry form.] You can also{' '}
              <Link to="/admissions" className="font-semibold text-[#162660] underline underline-offset-2">
                submit an admission enquiry
              </Link>{' '}
              for the specific standard.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
