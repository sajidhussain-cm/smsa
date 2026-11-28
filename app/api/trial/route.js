import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { regionForCountry } from "../../../lib/pricing";
import { getSupabaseAdminClient } from "../../../lib/supabase/admin";

// Trial signup store.
// - When Supabase is connected (env vars set, see ADMIN-SETUP.md), each
//   signup is inserted into the `trials` table, where the owner manages
//   it from /admin. The insert uses the service-role key because the
//   table is private — visitors themselves get no access to it.
// - Otherwise (and as a safety net if a database insert ever fails, so a
//   lead is never lost) the signup is appended to data/trials.json in the
//   project root, exactly as the original v1 store did. Note the JSON
//   file does not persist on Vercel — connect Supabase for real storage.

const DATA_FILE = path.join(process.cwd(), "data", "trials.json");

async function saveToLocalFile(record) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  let rows = [];
  try {
    rows = JSON.parse(await fs.readFile(DATA_FILE, "utf8"));
    if (!Array.isArray(rows)) rows = [];
  } catch {
    rows = [];
  }
  rows.push(record);
  await fs.writeFile(DATA_FILE, JSON.stringify(rows, null, 2));
}

export async function POST(req) {
  const body = await req.json().catch(() => null);

  if (!body || !body.businessName || !body.ownerName || !body.whatsapp) {
    return NextResponse.json(
      { ok: false, error: "Business name, owner name and WhatsApp number are required." },
      { status: 400 }
    );
  }

  const fields = {
    businessName: String(body.businessName).trim(),
    ownerName: String(body.ownerName).trim(),
    whatsapp: String(body.whatsapp).trim(),
    country: body.country || "Pakistan",
    businessType: body.businessType || "Retail shop",
    want: body.want ? String(body.want).trim() : "Ad video",
  };

  const supabase = getSupabaseAdminClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("trials")
      .insert({
        business_name: fields.businessName,
        owner_name: fields.ownerName,
        whatsapp: fields.whatsapp,
        country: fields.country,
        currency: regionForCountry(fields.country).currency,
        business_type: fields.businessType,
        want: fields.want,
        status: "new",
      })
      .select("id")
      .single();
    if (!error && data) {
      return NextResponse.json({ ok: true, id: data.id });
    }
    // Fall through to the local file so the signup is not lost.
  }

  const record = {
    id: Date.now().toString(36),
    createdAt: new Date().toISOString(),
    ...fields,
    status: "trial-day-1",
  };

  try {
    await saveToLocalFile(record);
  } catch {
    // A disk failure should not block the visitor's trial from starting.
  }

  return NextResponse.json({ ok: true, id: record.id });
}
