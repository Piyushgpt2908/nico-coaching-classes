import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EnquiryForm } from '../components/EnquiryForm';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { DemoBanner } from '../components/DemoBanner';
import { siteConfig } from '../data/siteConfig';
import { seoMetadata } from '../data/seoMetadata';
import { usePageMetadata } from '../hooks/usePageMetadata';

export function Contact() {
  usePageMetadata({
    ...seoMetadata.contact,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact' },
    ],
  });

  return (
    <>
      <PageHeader
        badge="Contact Desk"
        title="Reach the Thane Centre"
        description="Ask about batch timings, syllabus coverage, or current fee details."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="section-container space-y-10">
          <DemoBanner
            title="Contact Placeholders"
            message="Update phone, email, centre street address, and WhatsApp number in src/data/siteConfig.ts and .env before going live."
          />

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#E6E2DA] bg-white p-6">
                <h2 className="font-heading text-xl font-bold text-[#162660]">
                  Centre Information
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-[#162660]">
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D0E6FD]/45 text-[#162660]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#162660]">Location</p>
                      <p className="text-[#4E5B73]">{siteConfig.location.display}</p>
                      <p className="mt-0.5 text-xs text-[#4E5B73]">
                        {siteConfig.location.addressNotice}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D0E6FD]/45 text-[#162660]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#162660]">Phone</p>
                      <p className="text-[#4E5B73]">{siteConfig.contact.phoneDisplay}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D0E6FD]/45 text-[#162660]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#162660]">Email</p>
                      <p className="break-all text-[#4E5B73]">
                        {siteConfig.contact.emailPlaceholder}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D0E6FD]/45 text-[#162660]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-[#162660]">Desk Hours</p>
                      <p className="text-[#4E5B73]">{siteConfig.contact.officeHoursPlaceholder}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 border-t border-[#E6E2DA] pt-5">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#4E5B73]">
                    WhatsApp Desk
                  </p>
                  <WhatsAppButton variant="inline" label="Message on WhatsApp" />
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#E6E2DA] bg-white">
                <div className="aspect-16/10 w-full bg-[#FAF9F7]">
                  <iframe
                    title="Thane Area Map Placeholder"
                    src={siteConfig.location.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="border-t border-[#E6E2DA] px-4 py-3 text-xs text-[#4E5B73]">
                  Thane area preview (replace embed URL in{' '}
                  <code className="rounded bg-[#FAF9F7] px-1 py-0.5 text-[#162660]">
                    siteConfig.ts
                  </code>
                  ).
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                leadSource="Contact Page Form"
                heading="Send a Question"
                subheading="Share the student’s class and what you want to check (batch timings, subjects, or fee details)."
                submitLabel="Send Enquiry"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
