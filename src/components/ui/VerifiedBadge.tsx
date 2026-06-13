import { cn } from "@/lib/cn";

type VerifiedBadgeProps = {
  /** e.g. "SSAIB" → renders "SSAIB VERIFIED" */
  label: string;
  className?: string;
};

/**
 * Green pill with a checkmark circle, monospace uppercase text.
 * e.g. "SSAIB VERIFIED".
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
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5 shrink-0"
        fill="currentColor"
        aria-hidden
      >
        <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm3.78 5.97a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06 0L4.22 9.28a.75.75 0 011.06-1.06l1.72 1.72 3.72-3.72a.75.75 0 011.06 0z" />
      </svg>
      {label} Verified
    </span>
  );
}
