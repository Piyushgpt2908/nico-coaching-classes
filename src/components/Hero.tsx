import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { EnquiryForm } from './EnquiryForm';

const batchHighlights = [
  { label: 'Std. 1–9 & SSC Board', courseOption: 'SSC (Class 10th)' },
  { label: '11th–12th HSC (Sci & Com)', courseOption: 'HSC (11th–12th Science)' },
  { label: 'MHT-CET, JEE & NEET', courseOption: 'MHT-CET' },
  { label: 'B.Com & CA Batches', courseOption: 'B.Com' },
];

export function Hero() {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [pulseForm, setPulseForm] = useState(false);

  const handleChipClick = (courseOption: string) => {
    setSelectedCourse(courseOption);
    setPulseForm(true);
    window.setTimeout(() => setPulseForm(false), 600);
  };

  return (
    <section className="border-b border-[#E6E2DA] bg-[#FAF9F7]">
      <div className="section-container py-8 sm:py-10 lg:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: H1, Supporting H2, Description & Interactive Batch Chips */}
          <div className="space-y-4 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E2DA] bg-white px-3.5 py-1 text-xs font-medium tracking-wide text-[#162660]">
              <span className="h-2 w-2 rounded-full bg-[#162660]" aria-hidden="true" />
              <span>Nico Coaching Classes · Thane, Maharashtra</span>
            </div>

            <h1 className="font-heading text-3xl font-bold leading-[1.16] text-[#162660] sm:text-4xl lg:text-[2.5rem]">
              Coaching Classes in Thane for School, College &amp; Competitive Exams
            </h1>

            <h2 className="font-heading text-lg font-medium tracking-wide text-[#4E5B73] sm:text-xl">
              Learn with Purpose. Achieve with Confidence.
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-[#4E5B73] sm:text-base">
              Explore structured learning and academic guidance for school students, junior college
              and competitive examinations.
            </p>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#4E5B73]">
                Tap a track to pre-fill your enquiry:
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {batchHighlights.map((item) => {
                  const isActive = selectedCourse === item.courseOption;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleChipClick(item.courseOption)}
                      aria-pressed={isActive}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-all active:scale-[0.98] ${isActive
                        ? 'border-[#162660] bg-[#D0E6FD]/45 text-[#162660] shadow-xs'
                        : 'border-[#E6E2DA] bg-white text-[#162660] hover:border-[#162660]/35 hover:bg-[#F1E4D1]/35'
                        }`}
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-[#162660]"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#162660] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all active:scale-[0.98] hover:bg-[#0F1B47]"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/resources"
                className="inline-flex items-center justify-center rounded-lg border border-[#E6E2DA] bg-white px-5 py-3 text-sm font-semibold text-[#162660] transition-all active:scale-[0.98] hover:border-[#162660]/40 hover:bg-[#F1E4D1]/40"
              >
                Textbooks &amp; Question Papers
              </Link>
            </div>
          </div>

          {/* Right Column: Compact Admission Enquiry Form */}
          <div
            id="enquiry-form"
            className={`rounded-xl transition-all duration-300 lg:col-span-6 ${pulseForm ? 'ring-2 ring-[#162660]/40 ring-offset-2 ring-offset-[#FAF9F7]' : ''
              }`}
          >
            <EnquiryForm
              compact
              defaultCourse={selectedCourse}
              leadSource="Homepage Hero Enquiry Form"
              heading="Ask About Batches &amp; Timings"
              subheading="Get current batch timings and fee details in Thane."
              submitLabel="Request Batch Details"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
