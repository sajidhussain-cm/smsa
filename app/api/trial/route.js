import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

// v1 trial store: appends each free-trial signup to data/trials.json
// in the project root. Swap for a real database when auth lands.

const DATA_FILE = path.join(process.cwd(), "data", "trials.json");

export async function POST(req) {
  const body = await req.json().catch(() => null);

  if (!body || !body.businessName || !body.ownerName || !body.whatsapp) {
    return NextResponse.json(
      { ok: false, error: "Business name, owner name and WhatsApp number are required." },
      { status: 400 }
    );
  }

  const record = {
    id: Date.now().toString(36),
    createdAt: new Date().toISOString(),
    businessName: String(body.businessName).trim(),
    ownerName: String(body.ownerName).trim(),
    whatsapp: String(body.whatsapp).trim(),
    country: body.country || "Pakistan",
    businessType: body.businessType || "Retail shop",
    want: body.want ? String(body.want).trim() : "Ad video",
    status: "trial-day-1",
  };

  try {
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
  } catch {
    // v1: a disk failure should not block the user's trial from starting.
  }

  return NextResponse.json({ ok: true, id: record.id });
}
