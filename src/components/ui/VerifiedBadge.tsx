import { cn } from "@/lib/cn";

type VerifiedBadgeProps = {
  /** Label text, e.g. "SSAIB" → renders "SSAIB VERIFIED". */
  label: string;
  className?: string;
};

/**
 * Green pill with a checkmark circle and monospace uppercase text, used to mark
 * a verified certification, e.g. "SSAIB VERIFIED".
 */
export function VerifiedBadge({ label, className }: VerifiedBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-green-light px-2.5 py-1",
        "font-mono text-xs font-medium uppercase tracking-wide text-green",
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5 shrink-0"
        fill="currentColor"
      >
        <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm3.7 6.1l-4.2 4.2a.75.75 0 01-1.06 0L4.3 8.26a.75.75 0 011.06-1.06l1.61 1.6 3.67-3.66a.75.75 0 011.06 1.06z" />
      </svg>
      {label} Verified
    </span>
  );
}
