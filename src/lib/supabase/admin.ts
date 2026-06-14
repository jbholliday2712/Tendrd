import { createClient } from "@supabase/supabase-js";

/**
 * Privileged Supabase client using the service-role key. BYPASSES row-level
 * security — only ever import this from trusted server-side code (server
 * actions / route handlers), never from a Client Component.
 *
 * Used for cross-tenant queries such as tender-to-contractor matching, where
 * we must read every contractor's row regardless of the current session.
 */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );
}
