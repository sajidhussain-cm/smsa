"use client";

import { useCallback, useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "../../lib/supabase/client";
import { isSupabaseConfigured } from "../../lib/supabase/config";

const STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "converted", label: "Converted" },
  { value: "closed", label: "Closed" },
];

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function whatsappHref(number) {
  let digits = String(number || "").replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `92${digits.slice(1)}`;
  return digits ? `https://wa.me/${digits}` : null;
}

export default function TrialList() {
  const [rows, setRows] = useState(null); // null = loading
  const [error, setError] = useState("");
  const [noteDrafts, setNoteDrafts] = useState({});
  const [savingId, setSavingId] = useState("");
  // Without a database, the signups live in the site's local store and
  // are managed through /api/admin/trials instead of Supabase.
  const useLocal = !isSupabaseConfigured();

  const load = useCallback(async () => {
    if (useLocal) {
      try {
        const res = await fetch("/api/admin/trials");
        if (!res.ok) throw new Error("load failed");
        const data = await res.json();
        setRows(data.rows || []);
      } catch {
        setError("The signups could not be loaded. Please refresh the page.");
        setRows([]);
      }
      return;
    }
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    const { data, error: loadError } = await supabase
      .from("trials")
      .select("*")
      .order("created_at", { ascending: false });
    if (loadError) {
      setError("The signups could not be loaded. Please refresh the page.");
      setRows([]);
      return;
    }
    setRows(data || []);
  }, [useLocal]);

  useEffect(() => {
    load();
  }, [load]);

  async function updateRow(id, patch) {
    if (useLocal) {
      setSavingId(id);
      let ok = false;
      try {
        const res = await fetch("/api/admin/trials", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, patch }),
        });
        ok = res.ok;
      } catch {
        ok = false;
      }
      setSavingId("");
      if (!ok) {
        setError("That change could not be saved. Please try again.");
        return false;
      }
      setError("");
      setRows((current) =>
        current.map((row) => (row.id === id ? { ...row, ...patch } : row))
      );
      return true;
    }
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return false;
    setSavingId(id);
    const { error: updateError } = await supabase
      .from("trials")
      .update(patch)
      .eq("id", id);
    setSavingId("");
    if (updateError) {
      setError("That change could not be saved. Please try again.");
      return false;
    }
    setError("");
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, ...patch } : row))
    );
    return true;
  }

  async function onStatusChange(row, value) {
    await updateRow(row.id, { status: value });
  }

  async function onSaveNote(row) {
    const notes = noteDrafts[row.id] ?? row.notes ?? "";
    const ok = await updateRow(row.id, { notes });
    if (ok) {
      setNoteDrafts((drafts) => {
        const next = { ...drafts };
        delete next[row.id];
        return next;
      });
    }
  }

  async function onDelete(row) {
    const label = row.business_name || "this signup";
    if (
      !window.confirm(
        `Delete the signup from ${label}? This cannot be undone.`
      )
    ) {
      return;
    }
    if (useLocal) {
      setSavingId(row.id);
      let ok = false;
      try {
        const res = await fetch("/api/admin/trials", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: row.id }),
        });
        ok = res.ok;
      } catch {
        ok = false;
      }
      setSavingId("");
      if (!ok) {
        setError("That signup could not be deleted. Please try again.");
        return;
      }
      setRows((current) => current.filter((r) => r.id !== row.id));
      return;
    }
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setSavingId(row.id);
    const { error: deleteError } = await supabase
      .from("trials")
      .delete()
      .eq("id", row.id);
    setSavingId("");
    if (deleteError) {
      setError("That signup could not be deleted. Please try again.");
      return;
    }
    setRows((current) => current.filter((r) => r.id !== row.id));
  }

  const counts = (rows || []).reduce((acc, row) => {
    acc[row.status] = (acc[row.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="adm-page">
      <div className="adm-page-head">
        <div>
          <p className="label">
            <span className="no">Admin</span> — Trial signups
          </p>
          <h1 className="display adm-page-title">Who signed up for 3 free days</h1>
        </div>
        <div className="adm-stats">
          <span>
            <strong>{rows ? rows.length : "—"}</strong> total
          </span>
          <span>
            <strong>{counts.new || 0}</strong> new
          </span>
          <span>
            <strong>{counts.converted || 0}</strong> converted
          </span>
        </div>
      </div>

      {error && <p className="adm-error adm-error-bar">{error}</p>}

      {rows === null ? (
        <p className="adm-loading">Loading signups…</p>
      ) : rows.length === 0 ? (
        <div className="adm-empty">
          <h2 className="display">No signups yet</h2>
          <p>
            When someone starts the free trial on the site, their details
            will appear here — name, WhatsApp number, business and what
            they want made.
          </p>
        </div>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Signed up</th>
                <th>Business</th>
                <th>Contact</th>
                <th>Wants</th>
                <th>Region</th>
                <th>Status</th>
                <th>Notes</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const wa = whatsappHref(row.whatsapp);
                const noteValue = noteDrafts[row.id] ?? row.notes ?? "";
                const noteDirty =
                  noteDrafts[row.id] !== undefined &&
                  noteDrafts[row.id] !== (row.notes ?? "");
                return (
                  <tr key={row.id}>
                    <td className="adm-cell-date">{formatDate(row.created_at)}</td>
                    <td>
                      <span className="adm-cell-main">{row.business_name}</span>
                      <span className="adm-cell-sub">{row.business_type}</span>
                    </td>
                    <td>
                      <span className="adm-cell-main">{row.owner_name}</span>
                      {wa ? (
                        <a
                          className="adm-cell-sub adm-wa"
                          href={wa}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {row.whatsapp} ↗
                        </a>
                      ) : (
                        <span className="adm-cell-sub">{row.whatsapp}</span>
                      )}
                    </td>
                    <td>{row.want}</td>
                    <td>
                      {row.country}
                      <span className="adm-cell-sub">{row.currency}</span>
                    </td>
                    <td>
                      <select
                        className={`adm-status adm-status-${row.status}`}
                        value={row.status}
                        disabled={savingId === row.id}
                        onChange={(e) => onStatusChange(row, e.target.value)}
                        aria-label={`Status for ${row.business_name}`}
                      >
                        {STATUSES.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="adm-cell-notes">
                      <textarea
                        value={noteValue}
                        rows={2}
                        placeholder="Add a note…"
                        onChange={(e) =>
                          setNoteDrafts((drafts) => ({
                            ...drafts,
                            [row.id]: e.target.value,
                          }))
                        }
                        aria-label={`Notes for ${row.business_name}`}
                      />
                      {noteDirty && (
                        <button
                          type="button"
                          className="adm-mini-btn"
                          disabled={savingId === row.id}
                          onClick={() => onSaveNote(row)}
                        >
                          {savingId === row.id ? "Saving…" : "Save note"}
                        </button>
                      )}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="adm-delete"
                        disabled={savingId === row.id}
                        onClick={() => onDelete(row)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
