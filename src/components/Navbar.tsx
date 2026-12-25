import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { GraduationCap, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ScrollProgress } from './ScrollProgress';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/faculty', label: 'Faculty' },
  { to: '/results', label: 'Results' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E2DA] bg-white/95 backdrop-blur-xs">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#162660] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <div className="section-container flex h-18 items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
          aria-label={`${siteConfig.brandName} Home`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#162660] text-white transition-colors group-hover:bg-[#0F1B47]">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-heading text-base font-bold leading-tight text-[#162660] sm:text-lg">
              {siteConfig.brandName}
            </span>
            <span className="text-[11px] font-medium tracking-wide text-[#4E5B73]">
              Thane, Maharashtra
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#D0E6FD]/45 font-semibold text-[#162660]'
                    : 'text-[#4E5B73] hover:bg-[#FAF9F7] hover:text-[#162660]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/admissions"
            className="hidden rounded-lg bg-[#162660] px-4 py-2.5 text-sm font-semibold text-white transition-all active:scale-[0.98] hover:bg-[#0F1B47] sm:inline-flex"
          >
            Admission Enquiry
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#162660] transition-colors hover:bg-[#FAF9F7] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`overflow-hidden border-t border-[#E6E2DA] bg-white transition-all duration-200 ease-out lg:hidden ${
          mobileOpen ? 'max-h-[34rem] opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile navigation" className="section-container flex flex-col gap-3 py-4">
          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                tabIndex={mobileOpen ? 0 : -1}
                className={({ isActive }) =>
                  `rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-all active:scale-[0.98] ${
                    isActive
                      ? 'border-[#162660]/25 bg-[#D0E6FD]/40 font-semibold text-[#162660]'
                      : 'border-[#E6E2DA] bg-[#FAF9F7] text-[#162660] hover:bg-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <Link
            to="/admissions"
            tabIndex={mobileOpen ? 0 : -1}
            className="inline-flex items-center justify-center rounded-lg bg-[#162660] px-4 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98] hover:bg-[#0F1B47]"
          >
            Admission Enquiry
          </Link>
        </nav>
      </div>
      <ScrollProgress />
    </header>
  );
}
