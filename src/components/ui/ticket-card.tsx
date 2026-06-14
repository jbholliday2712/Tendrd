import { cn } from "@/lib/utils";

type TicketCardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Show corner brackets permanently rather than only on hover. */
  bracketsAlways?: boolean;
};

/**
 * Signature "ticket" card — a paper surface with steel-coloured L-shaped
 * corner brackets (viewfinder reticle) on the top-left and bottom-right
 * corners. Brackets appear on hover by default; pass `bracketsAlways` to
 * keep them permanent. See BUILD_BRIEF.md "Signature component".
 */
export function TicketCard({
  bracketsAlways = false,
  className,
  children,
  ...props
}: TicketCardProps) {
  const bracketVisibility = bracketsAlways
    ? "opacity-100"
    : "opacity-0 group-hover:opacity-100";

  return (
    <div
      className={cn(
        "group relative rounded-md border border-line bg-white p-5 transition-colors",
        className,
      )}
      {...props}
    >
      {/* top-left bracket */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-steel transition-opacity",
          bracketVisibility,
        )}
      />
      {/* bottom-right bracket */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-steel transition-opacity",
          bracketVisibility,
        )}
      />
      {children}
    </div>
  );
}
