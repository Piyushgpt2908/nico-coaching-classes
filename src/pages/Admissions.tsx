import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, ClipboardList, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EnquiryForm } from '../components/EnquiryForm';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { enquiryCourseOptions } from '../data/courses';
import { seoMetadata } from '../data/seoMetadata';
import { usePageMetadata } from '../hooks/usePageMetadata';

const steps = [
  {
    title: 'Send student & parent details',
    description: 'Pick the student’s current standard and interested batch.',
  },
  {
    title: 'Get timings & fee sheet',
    description: 'We confirm open batch slots and share the current academic-year fee structure.',
  },
  {
    title: 'Confirm batch & orientation',
    description: 'Visit the Thane desk to complete admission formalities and collect printed material.',
  },
];

export function Admissions() {
  const [searchParams] = useSearchParams();
  const requestedCourse = searchParams.get('course') ?? '';
  const validDefaultCourse = enquiryCourseOptions.includes(
    requestedCourse as (typeof enquiryCourseOptions)[number],
  )
    ? requestedCourse
    : '';

  usePageMetadata({
    ...seoMetadata.admissions,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Admission Enquiry' },
    ],
  });

  return (
    <>
      <PageHeader
        badge="Admissions"
        title="Admission Enquiry"
        description="Request current batch timings, syllabus coverage, and fee details in Thane, Maharashtra."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Admission Enquiry' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="section-container">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <EnquiryForm
                defaultCourse={validDefaultCourse}
                leadSource="Admission Enquiry Page"
              />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-xl border border-[#E6E2DA] bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <ClipboardList className="h-5 w-5 text-[#162660]" aria-hidden="true" />
                  <h2 className="font-heading text-lg font-bold text-[#162660]">
                    What Happens Next
                  </h2>
                </div>
                <ol className="mt-5 space-y-4">
                  {steps.map((step, idx) => (
                    <li key={step.title} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D0E6FD]/45 text-xs font-bold text-[#162660]">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-heading text-sm font-bold text-[#162660]">
                          {step.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#4E5B73]">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-[#E6E2DA] bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-[#162660]" aria-hidden="true" />
                  <h2 className="font-heading text-lg font-bold text-[#162660]">
                    Open Categories
                  </h2>
                </div>
                <ul className="mt-4 space-y-2 text-xs text-[#162660]">
                  {enquiryCourseOptions.map((option) => (
                    <li key={option} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#162660]" aria-hidden="true" />
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-[#E6E2DA] pt-5">
                  <p className="mb-3 text-xs font-medium text-[#4E5B73]">
                    Prefer direct WhatsApp?
                  </p>
                  <WhatsAppButton variant="inline" label="Enquire via WhatsApp" className="w-full" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
