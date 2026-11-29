"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";
import { isSupabaseConfigured } from "../../lib/supabase/config";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setBusy(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setBusy(false);
    if (signInError) {
      setError(
        "That email and password did not match. Please check them and try again."
      );
      return;
    }
    const next = searchParams.get("next");
    router.replace(next && next.startsWith("/admin") ? next : "/admin");
    router.refresh();
  }

  // No-database mode: the panel password (ADMIN_PASSWORD) is the
  // sign-in. The server checks it and sets the session cookie.
  async function onSubmitPanelPassword(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    let res = null;
    try {
      res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
    } catch {
      res = null;
    }
    setBusy(false);
    if (!res || !res.ok) {
      setError(
        "That password did not match. Please check it and try again."
      );
      return;
    }
    const next = searchParams.get("next");
    router.replace(next && next.startsWith("/admin") ? next : "/admin");
    router.refresh();
  }

  return (
    <div className="adm-login-card">
      <div className="adm-login-brand">
        <span className="wordmark">
          SMSA<sup>®</sup>
        </span>
        <span className="adm-topbar-tag">Admin</span>
      </div>
      <h1 className="display">Sign in</h1>

      {configured ? (
        <>
          <p className="adm-login-sub">
            Sign in with the admin account to see trial signups and manage
            prices.
          </p>
          <form onSubmit={onSubmit} className="adm-form">
            <label className="adm-field">
              <span>Email</span>
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label className="adm-field">
              <span>Password</span>
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
              />
            </label>
            {error && <p className="adm-error">{error}</p>}
            <button
              type="submit"
              className="btn btn-accent adm-login-btn"
              disabled={busy}
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </>
      ) : (
        <>
          <p className="adm-login-sub">
            Sign in with the panel password to see trial signups and
            manage prices.
          </p>
          <form onSubmit={onSubmitPanelPassword} className="adm-form">
            <label className="adm-field">
              <span>Panel password</span>
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your panel password"
              />
            </label>
            {error && <p className="adm-error">{error}</p>}
            <button
              type="submit"
              className="btn btn-accent adm-login-btn"
              disabled={busy}
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </>
      )}

      <Link className="adm-login-back" href="/">
        ← Back to the site
      </Link>
    </div>
  );
}
