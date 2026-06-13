/**
 * Tiny className joiner — filters out falsy values.
 * Keeps a dependency-free alternative to clsx for v1.
 */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
