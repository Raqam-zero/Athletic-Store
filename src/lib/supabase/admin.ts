import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";
import { isSupabaseAdminConfigured } from "./env";

/**
 * Server-only Supabase admin client using the service_role key.
 * NEVER import this module from any Client Component.
 */
export function createSupabaseAdminClient() {
  if (!isSupabaseAdminConfigured()) {
    return null;
  }

  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
}
