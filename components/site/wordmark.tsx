import { cn } from "@/lib/utils";

export function SmileMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="16"
        cy="16"
        r="14.5"
        stroke="currentColor"
        strokeOpacity="0.45"
      />
      <path
        d="M8.5 12.5c1.7 5.9 4.4 8.9 7.5 8.9s5.8-3 7.5-8.9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <SmileMark className="h-8 w-8 shrink-0 text-gold" />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[1.4rem] leading-none text-ivory">
          SmileCraft
        </span>
        <span className="mt-1.5 text-[0.6875rem] leading-none text-ivory/60">
          Dental Studio
        </span>
      </span>
    </span>
  );
}
