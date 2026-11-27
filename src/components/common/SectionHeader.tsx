import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <header className={cn("space-y-3", className)}>
      <div className="flex items-center gap-2.5">
        <span className="inline-block h-4 w-1 rounded-full bg-[#E50914]" aria-hidden="true" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E50914]">
          {eyebrow}
        </p>
      </div>
      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wide text-white leading-[0.98]">
        {title}
      </h1>
      {description ? (
        <p className="max-w-2xl text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
          {description}
        </p>
      ) : null}
    </header>
  );
}
