import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  isDefaultPasswordInUse,
  isValidSessionToken,
} from "../../../../lib/admin-auth";

// Lets the panel shell show whether the panel-password session is
// active and whether the temporary default password is still in use
// (so it can show the "set a real password" warning banner).
export async function GET() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  const authed = await isValidSessionToken(token);
  return NextResponse.json({
    authed,
    defaultPassword: isDefaultPasswordInUse(),
  });
}
