import { Link } from 'react-router-dom';
import { Clock, GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import { coursesData } from '../data/courses';
import { siteConfig } from '../data/siteConfig';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Faculty', to: '/faculty' },
  { label: 'Results', to: '/results' },
  { label: 'Resources & Notes', to: '/resources' },
  { label: 'Classroom Gallery', to: '/resources?tab=gallery' },
  { label: 'Contact', to: '/contact' },
  { label: 'Admission Enquiry', to: '/admissions' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E6E2DA] bg-[#162660] text-slate-200">
      <div className="section-container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#162660]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-lg font-bold text-white">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="text-sm font-medium text-[#D0E6FD]">{siteConfig.tagline}</p>
            <p className="text-xs leading-relaxed text-slate-300">{siteConfig.demoNotice}</p>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="transition-colors hover:text-[#D0E6FD] hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Batches
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              {coursesData.map((course) => (
                <li key={course.slug}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="transition-colors hover:text-[#D0E6FD] hover:underline underline-offset-4"
                  >
                    {course.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Centre Desk
            </h2>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D0E6FD]" aria-hidden="true" />
                <span>{siteConfig.location.display}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D0E6FD]" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D0E6FD]" aria-hidden="true" />
                <span className="break-all">{siteConfig.contact.emailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D0E6FD]" aria-hidden="true" />
                <span>{siteConfig.contact.officeHoursPlaceholder}</span>
              </li>
            </ul>

            <div className="pt-1">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
                Social Channels
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {siteConfig.socialLinks.map((social) => (
                  <Link
                    key={social.platform}
                    to="/contact"
                    className="rounded-lg border border-white/20 px-2.5 py-1 text-xs text-slate-200 transition-colors hover:border-[#D0E6FD] hover:bg-white/10 hover:text-white"
                    title={social.label}
                  >
                    {social.platform}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. Portfolio demonstration build.
          </p>
          <p>Thane, Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}
