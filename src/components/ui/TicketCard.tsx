import { cn } from "@/lib/cn";

type TicketCardProps = {
  children: React.ReactNode;
  className?: string;
  /**
   * When true the corner brackets are always visible. When false (default)
   * they appear on hover, giving the "viewfinder reticle" effect.
   */
  alwaysBracketed?: boolean;
} & React.HTMLAttributes<HTMLDivElement>;

/**
 * Signature Tendrd "ticket" card. Two opposite corners (top-left and
 * bottom-right) get a 2px steel-coloured L-shaped border. Used for tender
 * listings and profile cards.
 */
export function TicketCard({
  children,
  className,
  alwaysBracketed = false,
  ...rest
}: TicketCardProps) {
  const bracketBase =
    "pointer-events-none absolute h-4 w-4 border-steel transition-opacity duration-150";
  const bracketVisibility = alwaysBracketed
    ? "opacity-100"
    : "opacity-0 group-hover:opacity-100";

  return (
    <div
      className={cn(
        "group relative rounded-md border border-line bg-white p-5",
        className,
      )}
      {...rest}
    >
      {/* top-left bracket */}
      <span
        aria-hidden
        className={cn(
          bracketBase,
          bracketVisibility,
          "left-2 top-2 border-l-2 border-t-2",
        )}
      />
      {/* bottom-right bracket */}
      <span
        aria-hidden
        className={cn(
          bracketBase,
          bracketVisibility,
          "bottom-2 right-2 border-b-2 border-r-2",
        )}
      />
      {children}
    </div>
  );
}
