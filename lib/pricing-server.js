// Server-side pricing: the public pages read package prices from the
// Supabase `site_settings` table when the site is connected to Supabase,
// so prices changed in the admin panel show up on the site within about
// a minute — no redeploy needed.
//
// If Supabase is not configured, the same thing happens with the local
// settings file (data/settings.json, written by the panel in its
// no-database mode). If neither has a price stored, the matching value
// from lib/pricing.js is used instead. The site therefore renders
// identically with or without a database.
import { PACKAGES } from "./pricing";
import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  isSupabaseConfigured,
} from "./supabase/config";
import { getLocalPriceOverrides } from "./settings-store";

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

// Lays stored overrides (keys: "price.<package>.<currency>") over the
// built-in price list.
function applyOverrides(overrides) {
  const flat = {};
  for (const [key, value] of Object.entries(overrides || {})) {
    const clean = String(value || "").trim();
    if (clean) flat[key] = clean;
  }
  if (!Object.keys(flat).length) return PACKAGES;
  return PACKAGES.map((pkg) => {
    const prices = { ...pkg.prices };
    for (const currency of CURRENCIES) {
      const override = flat[`price.${pkg.id}.${currency}`];
      if (override) prices[currency] = override;
    }
    return { ...pkg, prices };
  });
}

// Returns the package list in exactly the shape lib/pricing.js exports,
// with any prices stored in Supabase (or, without a database, in the
// local settings file) laid over the built-in values.
export async function getPackages() {
  if (!isSupabaseConfigured()) {
    try {
      return applyOverrides(await getLocalPriceOverrides());
    } catch {
      return PACKAGES;
    }
  }
  try {
    const stored = await fetchPriceOverrides();
    // fetchPriceOverrides returns keys without the "price." prefix
    // ("<package>.<currency>"); normalise them to the shared shape.
    const overrides = {};
    for (const [key, value] of Object.entries(stored)) {
      overrides[`price.${key}`] = value;
    }
    return applyOverrides(overrides);
  } catch {
    return PACKAGES;
  }
}
