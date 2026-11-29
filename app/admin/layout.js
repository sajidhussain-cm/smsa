"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";
import { isSupabaseConfigured } from "../../lib/supabase/config";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";
  const configured = isSupabaseConfigured();

  const [state, setState] = useState("checking"); // checking | ready | signed-out
  const [email, setEmail] = useState("");
  const [defaultPassword, setDefaultPassword] = useState(false);

  // The admin has its own chrome — hide the public site header/footer.
  useEffect(() => {
    document.body.classList.add("adm-mode");
    return () => document.body.classList.remove("adm-mode");
  }, []);

  // No-database mode: the middleware has already checked the panel
  // session before this page was served, so the shell can render at
  // once. We only ask the server whether the temporary default
  // password is still in use, to show the warning banner.
  useEffect(() => {
    if (isLoginPage || configured) return;
    let active = true;
    fetch("/api/admin/session")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setDefaultPassword(Boolean(data.defaultPassword));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isLoginPage, configured]);

  useEffect(() => {
    if (isLoginPage || !configured) return;
    const supabase = getSupabaseBrowserClient();
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (data.session) {
        setEmail(data.session.user.email || "");
        setState("ready");
      } else {
        setState("signed-out");
        router.replace("/admin/login");
      }
    });
    return () => {
      active = false;
    };
  }, [isLoginPage, configured, router]);

  async function signOut() {
    if (configured) {
      const supabase = getSupabaseBrowserClient();
      if (supabase) await supabase.auth.signOut();
    } else {
      await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    }
    router.replace("/admin/login");
    router.refresh();
  }

  if (isLoginPage) {
    return <div className="adm-login-wrap">{children}</div>;
  }

  if (!configured) {
    return (
      <div className="adm-shell">
        <header className="adm-topbar">
          <div className="adm-topbar-inner">
            <Link href="/admin" className="wordmark">
              SMSA<sup>®</sup>
            </Link>
            <span className="adm-topbar-tag">Admin</span>
            <nav className="adm-nav">
              <Link href="/admin" className={pathname === "/admin" ? "active" : ""}>
                Trial signups
              </Link>
              <Link
                href="/admin/prices"
                className={pathname === "/admin/prices" ? "active" : ""}
              >
                Prices
              </Link>
              <Link href="/" target="_blank">
                View site ↗
              </Link>
            </nav>
            <div className="adm-user">
              <span className="adm-user-email">Panel password</span>
              <button type="button" className="adm-signout" onClick={signOut}>
                Sign out
              </button>
            </div>
          </div>
        </header>
        <div className="adm-main">
          {defaultPassword && (
            <p className="adm-error adm-error-bar">
              You are signed in with the temporary panel password. Set
              your own with the <strong>ADMIN_PASSWORD</strong>{" "}
              environment variable in Vercel, then redeploy — see
              ADMIN-SETUP.md.
            </p>
          )}
          {children}
        </div>
      </div>
    );
  }

  if (state !== "ready") {
    return (
      <div className="adm-shell">
        <div className="adm-main">
          <p className="adm-loading">Loading the admin panel…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="adm-shell">
      <header className="adm-topbar">
        <div className="adm-topbar-inner">
          <Link href="/admin" className="wordmark">
            SMSA<sup>®</sup>
          </Link>
          <span className="adm-topbar-tag">Admin</span>
          <nav className="adm-nav">
            <Link href="/admin" className={pathname === "/admin" ? "active" : ""}>
              Trial signups
            </Link>
            <Link
              href="/admin/prices"
              className={pathname === "/admin/prices" ? "active" : ""}
            >
              Prices
            </Link>
            <Link href="/" target="_blank">
              View site ↗
            </Link>
          </nav>
          <div className="adm-user">
            <span className="adm-user-email">{email}</span>
            <button type="button" className="adm-signout" onClick={signOut}>
              Sign out
            </button>
          </div>
        </div>
      </header>
      <div className="adm-main">{children}</div>
    </div>
  );
}
