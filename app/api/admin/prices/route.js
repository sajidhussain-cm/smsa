import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, isValidSessionToken } from "../../../../lib/admin-auth";
import { PACKAGES } from "../../../../lib/pricing";
import { getPackages } from "../../../../lib/pricing-server";
import {
  getLocalPriceOverrides,
  saveLocalPriceOverrides,
} from "../../../../lib/settings-store";
import { isSupabaseConfigured } from "../../../../lib/supabase/config";
import { getSupabaseAdminClient } from "../../../../lib/supabase/admin";

// Prices API for the admin panel's no-database mode (panel password
// sign-in). When Supabase is connected, the Prices page talks to the
// database directly and this route is only used to read the effective
// prices. Every handler requires the panel session cookie — the
// middleware also guards this path, this is a second lock.

const CURRENCIES = ["PKR", "INR", "USD"];

async function requireSession() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  return isValidSessionToken(token);
}

function keyFor(pkgId, currency) {
  return `price.${pkgId}.${currency}`;
}

export async function GET() {
  if (!(await requireSession())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  // The values the website currently shows (built-in list plus any
  // stored overrides), in the editor's key shape.
  const packages = await getPackages();
  const values = {};
  for (const pkg of packages) {
    for (const currency of CURRENCIES) {
      values[keyFor(pkg.id, currency)] = pkg.prices[currency];
    }
  }
  return NextResponse.json({ values });
}

export async function POST(request) {
  if (!(await requireSession())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const incoming = body?.values;
  if (!incoming || typeof incoming !== "object") {
    return NextResponse.json(
      { error: "No prices were sent." },
      { status: 400 }
    );
  }

  // Keep only the known keys, and never save a blank price.
  const clean = {};
  for (const pkg of PACKAGES) {
    for (const currency of CURRENCIES) {
      const key = keyFor(pkg.id, currency);
      const value = String(incoming[key] ?? "").trim();
      if (!value) {
        return NextResponse.json(
          { error: "No price can be left blank. Fill in every box, then save." },
          { status: 400 }
        );
      }
      clean[key] = value;
    }
  }

  if (isSupabaseConfigured()) {
    // Database mode: write the overrides into site_settings with the
    // service-role key. (The Prices page normally saves directly from
    // the browser in this mode; this keeps the API correct if used.)
    const admin = getSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json(
        {
          error:
            "The database is connected but its service-role key is missing, so prices cannot be saved from here.",
        },
        { status: 501 }
      );
    }
    const rows = Object.entries(clean).map(([key, value]) => ({
      key,
      value,
      updated_at: new Date().toISOString(),
    }));
    const { error } = await admin
      .from("site_settings")
      .upsert(rows, { onConflict: "key" });
    if (error) {
      return NextResponse.json(
        { error: "The prices could not be saved. Please try again." },
        { status: 500 }
      );
    }
    return NextResponse.json({ ok: true, stored: "database" });
  }

  // No-database mode: merge over any existing local overrides and save.
  const existing = await getLocalPriceOverrides();
  await saveLocalPriceOverrides({ ...existing, ...clean });
  return NextResponse.json({ ok: true, stored: "local" });
}
