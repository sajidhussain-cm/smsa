// ── Admin sign-in (panel password) ────────────────────────────────────
// The panel is guarded by a single password. Set it with the
// ADMIN_PASSWORD environment variable (see ADMIN-SETUP.md). Until then
// a documented local default is used, and the panel shows a warning
// banner until a real password is set.
//
// This password gate is the sign-in that works today, with no database
// connected. When the Supabase environment variables are added later,
// the panel switches back to the Supabase email-and-password sign-in
// (see lib/supabase) and this gate steps aside — the middleware picks
// the mode, so the two never run at the same time.
//
// The session cookie holds an HMAC of a fixed message keyed by the
// password itself — so changing the password signs everyone out, and
// the cookie reveals nothing about the password. Only Web Crypto is
// used, so this module works in middleware (edge) and API routes alike.

export const ADMIN_COOKIE = "smsa_admin_session";
export const DEFAULT_ADMIN_PASSWORD = "smsa-admin";
const SESSION_MESSAGE = "smsa-admin-session-v1";

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
}

export function isDefaultPasswordInUse() {
  return !process.env.ADMIN_PASSWORD;
}

const enc = new TextEncoder();
const hex = (buf) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function hmacHex(keyText, message) {
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(keyText),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(message)));
}

async function shaHex(text) {
  return hex(await crypto.subtle.digest("SHA-256", enc.encode(text)));
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length)
    return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function sessionToken() {
  return hmacHex(getAdminPassword(), SESSION_MESSAGE);
}

export async function isValidSessionToken(token) {
  if (!token) return false;
  return safeEqual(token, await sessionToken());
}

export async function passwordMatches(candidate) {
  if (typeof candidate !== "string" || !candidate) return false;
  const [a, b] = await Promise.all([
    shaHex(candidate),
    shaHex(getAdminPassword()),
  ]);
  return safeEqual(a, b);
}
