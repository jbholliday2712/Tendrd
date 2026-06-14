type CertBadgeProps = {
  /** Certification or system label, e.g. "SSAIB", "Gent Vigilon". */
  label: string;
  className?: string;
};

/**
 * Small steel-light pill in monospace, used for certifications and
 * system/specialism tags, e.g. "SSAIB".
 */
export function CertBadge({ label, className = "" }: CertBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-steel-light px-2 py-0.5 font-mono text-xs font-medium text-steel ${className}`}
    >
      {label}
    </span>
  );
}
