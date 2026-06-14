import { cn } from "@/lib/cn";

type CertBadgeProps = {
  /** Certification or specialism label, e.g. "SSAIB", "Gent Vigilon". */
  label: string;
  className?: string;
};

/**
 * Small steel-light pill in monospace, used for certifications and specialisms,
 * e.g. "SSAIB", "Gent Vigilon".
 */
export function CertBadge({ label, className }: CertBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-steel-light px-2.5 py-1",
        "font-mono text-xs font-medium text-steel",
        className,
      )}
    >
      {label}
    </span>
  );
}
