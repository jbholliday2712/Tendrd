import { cn } from "@/lib/utils";

type VerifiedBadgeProps = {
  /** Certification label, e.g. "SSAIB". Rendered uppercase. */
  label: string;
  className?: string;
};

/**
 * Green pill with a checkmark circle and monospace uppercase text, e.g.
 * "SSAIB VERIFIED". Used to mark a contractor's verified certifications.
 */
export function VerifiedBadge({ label, className }: VerifiedBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-green-light px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wide text-green",
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5 shrink-0"
        fill="currentColor"
      >
        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0Zm3.78 6.28-4.5 4.5a.75.75 0 0 1-1.06 0l-2-2a.75.75 0 1 1 1.06-1.06l1.47 1.47 3.97-3.97a.75.75 0 1 1 1.06 1.06Z" />
      </svg>
      {label} Verified
    </span>
  );
}
