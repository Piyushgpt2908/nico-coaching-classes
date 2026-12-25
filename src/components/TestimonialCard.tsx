import { Quote } from 'lucide-react';
import type { TestimonialItem } from '../data/testimonials';

interface TestimonialCardProps {
  item: TestimonialItem;
}

export function TestimonialCard({ item }: TestimonialCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-[#E6E2DA] bg-white p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D0E6FD]/45 text-[#162660]">
          <Quote className="h-4 w-4" aria-hidden="true" />
        </span>
        {item.isDemo && (
          <span className="rounded-md bg-[#FAF9F7] px-2.5 py-1 text-[11px] font-medium text-[#4E5B73] ring-1 ring-[#E6E2DA]">
            Placeholder
          </span>
        )}
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-[#162660]">{item.quote}</p>

      <div className="mt-5 border-t border-[#E6E2DA] pt-4">
        <p className="font-heading text-sm font-bold text-[#162660]">{item.label}</p>
        <p className="text-xs text-[#4E5B73]">
          {item.roleLabel} · {item.courseContext}
        </p>
      </div>
    </article>
  );
}
