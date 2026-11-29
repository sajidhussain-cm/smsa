import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { ADMIN_COOKIE, isValidSessionToken } from "../../../../lib/admin-auth";
import { regionForCountry } from "../../../../lib/pricing";

// Trial signups API for the admin panel's no-database mode. Reads and
// manages the same data/trials.json file the public /api/trial route
// appends to when Supabase is not connected, and normalises each record
// into the shape the panel's table uses (the database row shape).
// When Supabase is connected, the panel talks to the database directly
// and this route is not used. Every handler requires the panel session.

const DATA_FILE = path.join(process.cwd(), "data", "trials.json");
const STATUSES = ["new", "contacted", "converted", "closed"];

async function requireSession() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  return isValidSessionToken(token);
}

async function readRecords() {
  try {
    const rows = JSON.parse(await fs.readFile(DATA_FILE, "utf8"));
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

async function writeRecords(rows) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(rows, null, 2));
}

function normalise(record) {
  const country = record.country || "Pakistan";
  return {
    id: record.id,
    created_at: record.createdAt || record.created_at || null,
    business_name: record.businessName || record.business_name || "",
    owner_name: record.ownerName || record.owner_name || "",
    whatsapp: record.whatsapp || "",
    country,
    currency: record.currency || regionForCountry(country).currency,
    business_type: record.businessType || record.business_type || "",
    want: record.want || "",
    status: STATUSES.includes(record.status) ? record.status : "new",
    notes: record.notes || "",
  };
}

export async function GET() {
  if (!(await requireSession())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  const rows = (await readRecords())
    .map(normalise)
    .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  return NextResponse.json({ rows });
}

export async function PATCH(request) {
  if (!(await requireSession())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const { id, patch } = body || {};
  if (!id || !patch || typeof patch !== "object") {
    return NextResponse.json(
      { error: "A signup id and a change are required." },
      { status: 400 }
    );
  }
  const rows = await readRecords();
  const record = rows.find((row) => String(row.id) === String(id));
  if (!record) {
    return NextResponse.json({ error: "Signup not found." }, { status: 404 });
  }
  if (patch.status !== undefined) {
    if (!STATUSES.includes(patch.status)) {
      return NextResponse.json({ error: "Unknown status." }, { status: 400 });
    }
    record.status = patch.status;
  }
  if (patch.notes !== undefined) {
    record.notes = String(patch.notes);
  }
  await writeRecords(rows);
  return NextResponse.json({ ok: true, row: normalise(record) });
}

export async function DELETE(request) {
  if (!(await requireSession())) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const { id } = body || {};
  if (!id) {
    return NextResponse.json(
      { error: "A signup id is required." },
      { status: 400 }
    );
  }
  const rows = await readRecords();
  const next = rows.filter((row) => String(row.id) !== String(id));
  if (next.length === rows.length) {
    return NextResponse.json({ error: "Signup not found." }, { status: 404 });
  }
  await writeRecords(next);
  return NextResponse.json({ ok: true });
}
