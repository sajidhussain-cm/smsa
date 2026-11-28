// Supabase connection settings.
//
// These come from environment variables (see ADMIN-SETUP.md). When they
// are not set, the site runs exactly as before: trial signups are kept in
// data/trials.json and prices come from lib/pricing.js — nothing breaks,
// the database and the admin panel simply stay switched off.

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Server-side only. The service-role key bypasses row level security, so
// it must NEVER be exposed to the browser — no NEXT_PUBLIC_ prefix, and
// it is only read by code that runs on the server (the trial API route).
export const SUPABASE_SERVICE_ROLE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export function hasServiceRole() {
  return Boolean(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);
}
