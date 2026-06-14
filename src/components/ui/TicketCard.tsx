import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TicketCardProps = {
  children: ReactNode;
  className?: string;
  /**
   * "hover" shows the corner brackets only on hover (default for interactive
   * listings); "always" keeps them as a permanent decoration.
   */
  brackets?: "hover" | "always";
};

/**
 * The signature "ticket" card — a surface with viewfinder-style corner brackets
 * on two opposite corners (top-left and bottom-right), drawn in steel. Used for
 * tender listings and profile cards. See BUILD_BRIEF.md design system.
 */
export function TicketCard({
  children,
  className,
  brackets = "hover",
}: TicketCardProps) {
  const bracketBase =
    "pointer-events-none absolute h-4 w-4 border-steel transition-opacity";
  const visibility =
    brackets === "always"
      ? "opacity-100"
      : "opacity-0 group-hover:opacity-100";

  return (
    <div
      className={cn(
        "group relative rounded-lg border border-line bg-white p-5",
        className,
      )}
    >
      {/* top-left bracket */}
      <span
        aria-hidden
        className={cn(
          bracketBase,
          visibility,
          "left-1.5 top-1.5 border-l-2 border-t-2",
        )}
      />
      {/* bottom-right bracket */}
      <span
        aria-hidden
        className={cn(
          bracketBase,
          visibility,
          "bottom-1.5 right-1.5 border-b-2 border-r-2",
        )}
      />
      {children}
    </div>
  );
}
