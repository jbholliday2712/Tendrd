type VerifiedBadgeProps = {
  /** Label text, e.g. "SSAIB" → renders "SSAIB VERIFIED". */
  label: string;
  className?: string;
};

/**
 * Green pill with a checkmark circle and monospace uppercase text, used to
 * mark a verified certification, e.g. "SSAIB VERIFIED".
 */
export function VerifiedBadge({ label, className = "" }: VerifiedBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-green-light px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wide text-green ${className}`}
    >
      <svg
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5 shrink-0"
        fill="currentColor"
        aria-hidden
      >
        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0Zm3.78 6.28-4.5 4.5a.75.75 0 0 1-1.06 0l-2-2a.75.75 0 1 1 1.06-1.06l1.47 1.47 3.97-3.97a.75.75 0 1 1 1.06 1.06Z" />
      </svg>
      {label} Verified
    </span>
  );
}
