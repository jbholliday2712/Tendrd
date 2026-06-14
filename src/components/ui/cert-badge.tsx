import { cn } from "@/lib/utils";

type CertBadgeProps = {
  /** Short code or label, e.g. "SSAIB", "Gent Vigilon". */
  label: string;
  className?: string;
};

/**
 * Small steel-light pill in monospace, used to display a contractor's
 * specialisms or (unverified) certifications. For verified certs use
 * VerifiedBadge instead.
 */
export function CertBadge({ label, className }: CertBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-steel-light px-2.5 py-1 font-mono text-xs font-medium text-steel",
        className,
      )}
    >
      {label}
    </span>
  );
}
