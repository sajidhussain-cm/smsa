"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const COUNTRIES = ["Pakistan", "India", "USA", "Other"];
const BUSINESS_TYPES = ["Retail shop", "Wholesale", "Online store", "Other"];
const WANT_OPTIONS = ["Ad video", "Shorts & Reels", "Daily posts", "Captions & posts", "Not sure yet"];

// Homepage choice cards link here with ?want=<slug>.
const WANT_FROM_PARAM = {
  "ad-video": "Ad video",
  shorts: "Shorts & Reels",
  posts: "Daily posts",
};

function StartForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    want: WANT_FROM_PARAM[searchParams.get("want")] || "Ad video",
    businessName: "",
    ownerName: "",
    whatsapp: "",
    country: "Pakistan",
    businessType: "Retail shop",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.businessName.trim() || !form.ownerName.trim() || !form.whatsapp.trim()) {
      setError("Please fill in your business name, your name and your WhatsApp number.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("request failed");
    } catch {
      setError("Something went wrong while saving. Please try once more.");
      setSubmitting(false);
      return;
    }
    const q = new URLSearchParams({
      business: form.businessName.trim(),
      country: form.country,
      type: form.businessType,
      want: form.want,
    });
    router.push(`/welcome?${q.toString()}`);
  }

  return (
    <section>
      <div className="wrap form-layout">
        <div className="form-intro">
          <p className="label">
            <span className="no">Start</span> — Free trial
          </p>
          <h1 className="display">
            Start your <em>3 free days.</em>
          </h1>
          <p>
            Tell us about your business. We set up your trial, make the first video,
            and WhatsApp you before anything is posted.
          </p>
          <ul className="form-points">
            <li>
              <b>1</b> Three days of daily ad videos — free.
            </li>
            <li>
              <b>2</b> No card, no advance payment.
            </li>
            <li>
              <b>3</b> On day 4, you choose a package — or stop.
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} noValidate={false}>
          <p className="form-lead">
            Sign up — <strong>your 3 free days start today.</strong> No card. No payment.
          </p>

          {error ? <p className="form-error">{error}</p> : null}

          <div className="field">
            <label htmlFor="want">What do you want to get made first?</label>
            <select id="want" value={form.want} onChange={set("want")}>
              {WANT_OPTIONS.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="businessName">Business name *</label>
            <input
              id="businessName"
              type="text"
              required
              placeholder="e.g. 4B Traders"
              value={form.businessName}
              onChange={set("businessName")}
            />
          </div>

          <div className="field">
            <label htmlFor="ownerName">Your name *</label>
            <input
              id="ownerName"
              type="text"
              required
              placeholder="e.g. Ahmed Raza"
              value={form.ownerName}
              onChange={set("ownerName")}
            />
          </div>

          <div className="field">
            <label htmlFor="whatsapp">WhatsApp number *</label>
            <input
              id="whatsapp"
              type="tel"
              required
              placeholder="03xx-xxxxxxx"
              value={form.whatsapp}
              onChange={set("whatsapp")}
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="country">Country</label>
              <select id="country" value={form.country} onChange={set("country")}>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="businessType">Business type</label>
              <select id="businessType" value={form.businessType} onChange={set("businessType")}>
                {BUSINESS_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-accent" disabled={submitting} style={{ width: "100%" }}>
            {submitting ? "Starting…" : "Start my 3 free days"}
          </button>
          <p className="form-fineprint">
            We will WhatsApp you on the number above to confirm your trial and take
            your product photos. Nothing is posted without your approval.
          </p>
        </form>
      </div>
    </section>
  );
}

export default function StartPage() {
  return (
    <Suspense fallback={null}>
      <StartForm />
    </Suspense>
  );
}
