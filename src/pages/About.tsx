import { PageHeader } from '../components/PageHeader';
import { CTASection } from '../components/CTASection';
import { DemoBanner } from '../components/DemoBanner';
import { seoMetadata } from '../data/seoMetadata';
import { usePageMetadata } from '../hooks/usePageMetadata';

const classroomPractices = [
  {
    title: 'Small batches over packed halls',
    description:
      'Kept to [PLACEHOLDER: max students per batch] so teachers notice who stopped writing or fell behind in calculations.',
  },
  {
    title: 'Written tests every week',
    description:
      'Short chapter tests check step-marking, diagrams, and numerical accuracy well before prelims.',
  },
  {
    title: 'Printed notes, not endless dictation',
    description:
      'Class time goes into solving problems on the board and clearing doubts instead of copying pages.',
  },
  {
    title: 'Direct parent feedback',
    description:
      'Attendance and test marks are shared regularly with parents instead of waiting for term-end surprises.',
  },
];

export function About() {
  usePageMetadata({
    ...seoMetadata.about,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us' },
    ],
  });

  return (
    <>
      <PageHeader
        badge="About the Centre"
        title="How we run classes in Thane"
        description="Plain details on batch structure, weekly testing, and what parents can verify before enrolling."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="section-container space-y-10">
          <DemoBanner
            title="Verified Facts Placeholder"
            message="Replace the [PLACEHOLDER] markers below with your actual founding year, founder bio, Thane centre address, and batch size cap before publishing."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 rounded-xl border border-[#E6E2DA] bg-white p-6 sm:p-8 lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-[#162660]">
                Who this centre is built for
              </h2>
              <p className="text-sm leading-relaxed text-[#4E5B73] sm:text-base">
                Nico Coaching Classes serves students in Thane across school classes (Std.
                1st to 9th), SSC (10th), HSC Science &amp; Commerce (11th–12th), NEET, JEE, B.Com,
                and CA Foundation/Inter.
              </p>
              <p className="text-sm leading-relaxed text-[#4E5B73] sm:text-base">
                [PLACEHOLDER: Add 2–3 sentences about who runs the centre, when it started in
                Thane, and why you teach the subjects you do.]
              </p>
            </div>

            <div className="rounded-xl border border-[#E6E2DA] bg-[#162660] p-6 text-white sm:p-8 lg:col-span-5">
              <h2 className="font-heading text-xl font-bold text-white">Quick Centre Facts</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="border-b border-white/15 pb-3">
                  <dt className="text-xs text-[#D0E6FD]">Location</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    Thane, Maharashtra [PLACEHOLDER: East/West landmark]
                  </dd>
                </div>
                <div className="border-b border-white/15 pb-3">
                  <dt className="text-xs text-[#D0E6FD]">Year Started</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    [PLACEHOLDER: Founding year]
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#D0E6FD]">Modes Taught</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    Offline classroom batches + printed test series
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#162660]">
              Four habits we stick to
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {classroomPractices.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E6E2DA] bg-white p-6"
                >
                  <h3 className="font-heading text-lg font-bold text-[#162660]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E5B73]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
