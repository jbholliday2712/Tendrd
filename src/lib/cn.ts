/**
 * Tiny className joiner. Filters out falsy values so conditional classes can be
 * passed inline, e.g. cn("base", active && "is-active"). Kept dependency-free.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
