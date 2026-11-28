// Server-side pricing: the public pages read package prices from the
// Supabase `site_settings` table when the site is connected to Supabase,
// so prices changed in the admin panel show up on the site within about
// a minute — no redeploy needed.
//
// If Supabase is not configured, unreachable, or a price is missing, the
// matching value from lib/pricing.js is used instead. The site therefore
// renders identically with or without a database.
import { PACKAGES } from "./pricing";
import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  isSupabaseConfigured,
} from "./supabase/config";

const CURRENCIES = ["PKR", "INR", "USD"];

async function fetchPriceOverrides() {
  const query = new URLSearchParams({
    select: "key,value",
    key: "like.price.*",
  });
  const res = await fetch(`${SUPABASE_URL}/rest/v1/site_settings?${query}`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
    // Admin edits show up on the public site within a minute.
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`Supabase settings request failed: ${res.status}`);
  }
  const rows = await res.json();
  const overrides = {};
  for (const row of rows || []) {
    // Keys look like: price.days-10.PKR
    const parts = String(row.key).split(".");
    if (parts.length !== 3) continue;
    const [, pkgId, currency] = parts;
    if (!CURRENCIES.includes(currency)) continue;
    const value = String(row.value || "").trim();
    if (value) overrides[`${pkgId}.${currency}`] = value;
  }
  return overrides;
}

// Returns the package list in exactly the shape lib/pricing.js exports,
// with any prices stored in Supabase laid over the built-in values.
export async function getPackages() {
  if (!isSupabaseConfigured()) return PACKAGES;
  try {
    const overrides = await fetchPriceOverrides();
    if (!Object.keys(overrides).length) return PACKAGES;
    return PACKAGES.map((pkg) => {
      const prices = { ...pkg.prices };
      for (const currency of CURRENCIES) {
        const override = overrides[`${pkg.id}.${currency}`];
        if (override) prices[currency] = override;
      }
      return { ...pkg, prices };
    });
  } catch {
    return PACKAGES;
  }
}
