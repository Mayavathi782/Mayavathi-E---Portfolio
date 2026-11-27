import { cn } from "@/lib/utils";

interface MayaLogoProps {
  size?: "sm" | "md" | "lg";
  withWordmark?: boolean;
  className?: string;
}

export function MayaLogo({
  size = "md",
  withWordmark = false,
  className,
}: MayaLogoProps) {
  const dimensions =
    size === "sm"
      ? "h-6 w-6"
      : size === "lg"
        ? "h-10 w-10"
        : "h-8 w-8";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className={dimensions}
      >
        <path d="M5 31V5H11.5L18 19.5L24.5 5H31V31H25.2V14.5L19.6 26.5H16.4L10.8 14.5V31H5Z" fill="#E50914" />
        <path d="M5 5H11.5L18 19.5L16.4 26.5L5 5Z" fill="#B20710" fillOpacity="0.45" />
      </svg>
      {withWordmark ? (
        <span className="font-display text-2xl tracking-[0.14em] text-white leading-none">
          MAYA<span className="text-[#E50914]">.</span>
        </span>
      ) : null}
    </span>
  );
}
