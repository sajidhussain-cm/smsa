import { createClient } from "@supabase/supabase-js";
import {
  SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY,
  hasServiceRole,
} from "./config";

// Server-side Supabase client with the service-role key. It bypasses row
// level security, which is how the public /api/trial route can save a
// signup into the private trials table. This file must only ever be
// imported by server code (API routes, server components) — never by a
// client component.
let adminClient = null;

export function getSupabaseAdminClient() {
  if (!hasServiceRole()) return null;
  if (!adminClient) {
    adminClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return adminClient;
}
