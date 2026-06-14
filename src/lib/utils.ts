/**
 * Tiny class-name joiner. Filters out falsy values so conditional classes
 * read cleanly: cn("base", active && "active"). Kept dependency-free for v1.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
