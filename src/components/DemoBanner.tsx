import { Info } from 'lucide-react';

interface DemoBannerProps {
  title?: string;
  message: string;
}

export function DemoBanner({ title = 'Placeholder Notice', message }: DemoBannerProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#E6E2DA] bg-white p-4 text-sm text-[#162660]">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#4E5B73]" aria-hidden="true" />
      <div>
        <p className="font-heading text-sm font-bold">{title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-[#4E5B73] sm:text-sm">{message}</p>
      </div>
    </div>
  );
}
