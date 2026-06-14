import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel";

const variants: Record<Variant, string> = {
  // Amber CTA — primary actions (Post Tender, Submit Bid).
  primary: "bg-amber text-ink hover:bg-amber-dark hover:text-white",
  // Ink — secondary solid action.
  secondary: "bg-ink text-white hover:bg-ink-hover",
  // Ghost — low-emphasis / inline.
  ghost: "text-steel hover:bg-steel-light",
};

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return <button className={cn(base, variants[variant], className)} {...props} />;
}
