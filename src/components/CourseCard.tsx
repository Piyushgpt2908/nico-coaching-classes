import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CourseCategory } from '../data/courses';

interface CourseCardProps {
  course: CourseCategory;
  compact?: boolean;
}

export function CourseCard({ course, compact = false }: CourseCardProps) {
  return (
    <Link
      to={`/courses/${course.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E6E2DA] bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#162660]/45 hover:shadow-sm"
    >
      {!compact && (
        <div className="aspect-16/9 w-full overflow-hidden bg-[#FAF9F7]">
          <img
            src={course.image}
            alt={course.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            width={800}
            height={450}
          />
        </div>
      )}

      <div className={`flex flex-1 flex-col ${compact ? 'p-4' : 'p-5'}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex w-fit rounded-md bg-[#D0E6FD]/45 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#162660]">
            {compact ? course.categoryTag : course.levelLabel}
          </span>
          <ArrowRight
            className="h-4 w-4 text-[#4E5B73] transition-transform group-hover:translate-x-0.5 group-hover:text-[#162660]"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-2.5 font-heading text-lg font-bold text-[#162660]">
          {compact ? course.shortTitle : course.title}
        </h3>

        {compact ? (
          <p className="mt-1.5 text-xs leading-relaxed text-[#4E5B73]">
            {course.subjectsOrExams.slice(0, 3).join(' · ')}
          </p>
        ) : (
          <>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4E5B73]">
              {course.shortDescription}
            </p>
            <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label="Subjects or exams covered">
              {course.subjectsOrExams.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-[#E6E2DA] bg-[#FAF9F7] px-2 py-0.5 text-xs font-medium text-[#162660]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </>
        )}

        <div className={`mt-auto ${compact ? 'pt-3' : 'pt-4'}`}>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#162660]">
            Syllabus &amp; FAQs
          </span>
        </div>
      </div>
    </Link>
  );
}
