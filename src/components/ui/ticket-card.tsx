import type { ReactNode } from "react";

type TicketCardProps = {
  children: ReactNode;
  /** Show corner brackets always, or only on hover. Default: "hover". */
  brackets?: "always" | "hover";
  className?: string;
};

/**
 * The signature "ticket" card — a surface with viewfinder-style corner
 * brackets on two opposite corners (top-left, bottom-right). Brackets are
 * 2px steel L-shapes that appear on hover by default.
 */
export function TicketCard({
  children,
  brackets = "hover",
  className = "",
}: TicketCardProps) {
  const bracketOpacity =
    brackets === "always"
      ? "opacity-100"
      : "opacity-0 group-hover:opacity-100";

  return (
    <div
      className={`group relative rounded-lg border border-line bg-white p-5 transition-colors hover:border-steel/40 ${className}`}
    >
      {/* top-left bracket */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -left-px -top-px h-4 w-4 rounded-tl-lg border-l-2 border-t-2 border-steel transition-opacity ${bracketOpacity}`}
      />
      {/* bottom-right bracket */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -bottom-px -right-px h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-steel transition-opacity ${bracketOpacity}`}
      />
      {children}
    </div>
  );
}
