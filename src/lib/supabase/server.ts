import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Supabase client for Server Components, Server Actions, and Route Handlers.
 * Bridges Supabase auth to Next's cookie store so sessions persist and
 * refresh. `cookies()` is async in this Next version, so this is async too.
 *
 * Note: the `setAll` write is wrapped in try/catch because Server Components
 * cannot set cookies — that's expected, and session refresh is handled in
 * middleware. Writes from Server Actions / Route Handlers succeed.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component — safe to ignore.
          }
        },
      },
    },
  );
}
