import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Supabase client for use in Server Components, Server Actions and Route
 * Handlers. Cookies are async in Next 16, so this helper is async too.
 *
 * The `setAll` try/catch guards the Server Component case: cookies can only
 * be written from a Server Action or Route Handler. When called during a
 * render the write is a no-op, and session refresh is handled by the proxy.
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
            // Called from a Server Component — safe to ignore when a proxy
            // is refreshing sessions.
          }
        },
      },
    },
  );
}
