import type { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-[#E6E2DA] bg-white p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#D0E6FD]/45 text-[#162660]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-heading text-lg font-bold text-[#162660]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#4E5B73]">{description}</p>
    </div>
  );
}
