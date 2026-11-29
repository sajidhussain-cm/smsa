"use client";

import { useEffect, useState } from "react";
import { PACKAGES } from "../../lib/pricing";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";
import { isSupabaseConfigured } from "../../lib/supabase/config";

const CURRENCIES = [
  { code: "PKR", label: "Pakistan — PKR" },
  { code: "INR", label: "India — INR" },
  { code: "USD", label: "USA — USD" },
];

function keyFor(pkgId, currency) {
  return `price.${pkgId}.${currency}`;
}

export default function PriceEditor() {
  const [values, setValues] = useState(null); // null = loading
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  // Without a database, prices are read and saved through
  // /api/admin/prices (the site's local settings store).
  const useLocal = !isSupabaseConfigured();

  useEffect(() => {
    let active = true;
    (async () => {
      if (useLocal) {
        try {
          const res = await fetch("/api/admin/prices");
          if (!res.ok) throw new Error("load failed");
          const data = await res.json();
          if (active) setValues(data.values || {});
        } catch {
          if (active) {
            setError("The stored prices could not be loaded. Please refresh.");
            setValues({});
          }
        }
        return;
      }
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;
      // Start from the built-in price list, then lay the stored values
      // over it — a price that was never changed in the panel still
      // shows its current value.
      const initial = {};
      for (const pkg of PACKAGES) {
        for (const { code } of CURRENCIES) {
          initial[keyFor(pkg.id, code)] = pkg.prices[code];
        }
      }
      const { data, error: loadError } = await supabase
        .from("site_settings")
        .select("key,value")
        .like("key", "price.%");
      if (!active) return;
      if (loadError) {
        setError("The stored prices could not be loaded. Please refresh.");
      } else {
        for (const row of data || []) {
          if (row.key in initial) initial[row.key] = row.value;
        }
      }
      setValues(initial);
    })();
    return () => {
      active = false;
    };
  }, []);

  function setValue(key, value) {
    setSaved(false);
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSave(e) {
    e.preventDefault();
    setError("");
    setSaved(false);
    if (!values) return;

    if (useLocal) {
      const hasBlank = Object.values(values).some(
        (value) => !String(value).trim()
      );
      if (hasBlank) {
        setError("No price can be left blank. Fill in every box, then save.");
        return;
      }
      setBusy(true);
      let ok = false;
      let serverError = "";
      try {
        const res = await fetch("/api/admin/prices", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ values }),
        });
        ok = res.ok;
        if (!ok) {
          const data = await res.json().catch(() => ({}));
          serverError = data?.error || "";
        }
      } catch {
        ok = false;
      }
      setBusy(false);
      if (!ok) {
        setError(serverError || "The prices could not be saved. Please try again.");
        return;
      }
      setSaved(true);
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    const rows = Object.entries(values).map(([key, value]) => ({
      key,
      value: String(value).trim(),
      updated_at: new Date().toISOString(),
    }));
    if (rows.some((row) => !row.value)) {
      setError("No price can be left blank. Fill in every box, then save.");
      return;
    }

    setBusy(true);
    const { error: saveError } = await supabase
      .from("site_settings")
      .upsert(rows, { onConflict: "key" });
    setBusy(false);
    if (saveError) {
      setError("The prices could not be saved. Please try again.");
      return;
    }
    setSaved(true);
  }

  return (
    <div className="adm-page">
      <div className="adm-page-head">
        <div>
          <p className="label">
            <span className="no">Admin</span> — Prices
          </p>
          <h1 className="display adm-page-title">Package prices</h1>
          <p className="adm-page-sub">
            These are the prices shown on the website. Change any of them
            and save — the site picks the new prices up within about a
            minute, no redeploy needed. Type each price exactly as it
            should appear, e.g. <em>Rs 5,000</em>, <em>₹1,499</em> or{" "}
            <em>$19</em>.
          </p>
        </div>
      </div>

      {error && <p className="adm-error adm-error-bar">{error}</p>}
      {saved && (
        <p className="adm-success adm-error-bar">
          Prices saved. The website will show them within about a minute.
        </p>
      )}

      {values === null ? (
        <p className="adm-loading">Loading prices…</p>
      ) : (
        <form onSubmit={onSave} className="adm-price-form">
          {CURRENCIES.map(({ code, label }) => (
            <fieldset className="adm-price-group" key={code}>
              <legend className="label">
                <span className="no">{code}</span> — {label}
              </legend>
              <div className="adm-price-grid">
                {PACKAGES.map((pkg) => {
                  const key = keyFor(pkg.id, code);
                  return (
                    <label className="adm-field" key={key}>
                      <span>
                        {pkg.name} ({pkg.days} days)
                      </span>
                      <input
                        type="text"
                        value={values[key]}
                        onChange={(e) => setValue(key, e.target.value)}
                        required
                      />
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className="adm-savebar">
            <button type="submit" className="btn btn-accent" disabled={busy}>
              {busy ? "Saving…" : "Save prices"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
