import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, isValidSessionToken } from "./lib/admin-auth";
import { isSupabaseConfigured } from "./lib/supabase/config";

// Keeps the admin panel private, in one of two modes:
//
// - Database mode (Supabase environment variables set): the original
//   Supabase sign-in guards the panel, exactly as before.
// - Panel-password mode (no database connected): a single panel
//   password (ADMIN_PASSWORD, see lib/admin-auth.js) guards /admin and
//   the /api/admin routes with a signed session cookie, so the panel
//   is fully usable today. The moment the Supabase variables are
//   added, the site switches back to database mode on its own.
//
// Public pages pass through untouched in both modes.
export async function middleware(request) {
  const path = request.nextUrl.pathname;

  if (!isSupabaseConfigured()) {
    const isAdminPage = path === "/admin" || path.startsWith("/admin/");
    const isAdminApi = path.startsWith("/api/admin/");
    if (!isAdminPage && !isAdminApi) return NextResponse.next();
    if (path === "/api/admin/login") return NextResponse.next();

    const token = request.cookies.get(ADMIN_COOKIE)?.value;
    const authed = await isValidSessionToken(token);

    if (isAdminApi) {
      if (authed) return NextResponse.next();
      return NextResponse.json(
        { error: "Not signed in." },
        { status: 401 }
      );
    }

    if (path === "/admin/login") {
      if (authed) {
        const dashboardUrl = request.nextUrl.clone();
        dashboardUrl.pathname = "/admin";
        dashboardUrl.search = "";
        return NextResponse.redirect(dashboardUrl);
      }
      return NextResponse.next();
    }

    if (!authed) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      loginUrl.search = "";
      loginUrl.searchParams.set("next", path);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAdminPath = path === "/admin" || path.startsWith("/admin/");

  if (isAdminPath && path !== "/admin/login" && !user) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";
    loginUrl.search = "";
    loginUrl.searchParams.set("next", path);
    return NextResponse.redirect(loginUrl);
  }

  if (path === "/admin/login" && user) {
    const dashboardUrl = request.nextUrl.clone();
    dashboardUrl.pathname = "/admin";
    dashboardUrl.search = "";
    return NextResponse.redirect(dashboardUrl);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
