import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  title: string;
  description: string;
  badge?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({ title, description, badge, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="border-b border-[#E6E2DA] bg-white">
      <div className="section-container py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4E5B73]">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {index > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                {crumb.to ? (
                  <Link to={crumb.to} className="transition-colors hover:text-[#162660] hover:underline">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#162660]">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {badge && (
          <span className="inline-flex rounded-full bg-[#F1E4D1]/65 px-3 py-1 text-xs font-semibold text-[#162660]">
            {badge}
          </span>
        )}

        <h1 className="mt-3 font-heading text-3xl font-bold leading-tight text-[#162660] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4E5B73]">{description}</p>
      </div>
    </section>
  );
}
