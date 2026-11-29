// Local settings store — the no-database fallback for the admin panel.
//
// When Supabase is connected (env vars set, see ADMIN-SETUP.md), panel
// settings live in the `site_settings` table and this file is never
// used. Until then, price changes made in the panel are kept here, in
// data/settings.json, and lib/pricing-server.js lays them over the
// built-in price list — the same keys the database would hold
// ("price.<package>.<currency>").
//
// Note: this file does not persist across Vercel deployments and may
// not survive on serverless storage — connect Supabase for permanent
// storage. It keeps the panel fully usable in the meantime.
import { promises as fs } from "fs";
import path from "path";

const SETTINGS_FILE = path.join(process.cwd(), "data", "settings.json");

export async function readLocalSettings() {
  try {
    const parsed = JSON.parse(await fs.readFile(SETTINGS_FILE, "utf8"));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export async function writeLocalSettings(settings) {
  await fs.mkdir(path.dirname(SETTINGS_FILE), { recursive: true });
  await fs.writeFile(SETTINGS_FILE, JSON.stringify(settings, null, 2));
}

// Price overrides as a flat map: { "price.days-10.PKR": "Rs 5,000", … }
export async function getLocalPriceOverrides() {
  const settings = await readLocalSettings();
  const prices = settings.prices;
  return prices && typeof prices === "object" ? prices : {};
}

export async function saveLocalPriceOverrides(prices) {
  const settings = await readLocalSettings();
  settings.prices = prices;
  await writeLocalSettings(settings);
}
