import { UserRound } from 'lucide-react';
import type { FacultyMember } from '../data/faculty';

interface FacultyCardProps {
  member: FacultyMember;
  compact?: boolean;
}

export function FacultyCard({ member, compact = false }: FacultyCardProps) {
  return (
    <article
      className={`group flex h-full flex-col rounded-xl border border-[#E6E2DA] bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-[#162660]/45 hover:shadow-sm ${compact ? 'p-4.5' : 'p-6'
        }`}
    >
      <div className="flex items-center gap-3.5">
        <div
          className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-[#E6E2DA] bg-[#FAF9F7] text-[#162660] transition-colors group-hover:border-[#162660]/40 group-hover:bg-[#D0E6FD]/40"
          aria-hidden="true"
        >
          <UserRound className="h-4 w-4" />
          <span className="text-[10px] font-bold">{member.initials}</span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-heading text-base font-bold text-[#162660]">
            {member.name}
          </h3>
          <p className="truncate text-xs font-medium text-[#4E5B73]">
            {member.subjectSpecialization}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Course categories taught">
        {member.categories.map((cat) => (
          <span
            key={cat}
            className="rounded-md bg-[#F1E4D1]/55 px-2 py-0.5 text-[11px] font-semibold text-[#162660]"
          >
            {cat}
          </span>
        ))}
      </div>

      {!compact && (
        <p className="mt-3 text-xs font-medium text-[#4E5B73]">{member.designation}</p>
      )}
      <p className="mt-2 text-sm leading-relaxed text-[#4E5B73]">{member.introduction}</p>
    </article>
  );
}
