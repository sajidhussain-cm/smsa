import Link from "next/link";
import { priceFor, WHATSAPP_LINK } from "../lib/pricing";
import { getPackages } from "../lib/pricing-server";

// Prices can be changed from the admin panel; refresh the cached page
// about once a minute so edits show up without a redeploy.
export const revalidate = 60;

const CHOICES = [
  {
    no: "01",
    title: "Ad video",
    body: "A short video ad for your product.",
    href: "/start?want=ad-video",
  },
  {
    no: "02",
    title: "Shorts & Reels",
    body: "Daily short videos for TikTok, Instagram and YouTube.",
    href: "/start?want=shorts",
  },
  {
    no: "03",
    title: "Daily posts",
    body: "Photo posts with captions, every day.",
    href: "/start?want=posts",
  },
  {
    no: "04",
    title: "Not sure yet",
    body: "Talk to us on WhatsApp, we will suggest.",
    href: WHATSAPP_LINK,
    external: true,
  },
];

const STEPS = [
  {
    no: "Step 1",
    title: "Sign up free",
    body: "Two minutes. Your 3 free days start today.",
  },
  {
    no: "Step 2",
    title: "Send product photos",
    body: "On WhatsApp. Just photos and price.",
  },
  {
    no: "Step 3",
    title: "We make & post daily",
    body: "Your video/post is ready and posted on schedule.",
  },
];

const SERVICES = [
  {
    no: "01",
    title: "A new ad video every day",
    body: "A short video about your product, made fresh every day — showing the product, announcing a sale, or inviting shops to buy in bulk. Made for TikTok, Instagram Reels and YouTube Shorts, with your business name on it.",
  },
  {
    no: "02",
    title: "Captions written, posted for you",
    body: "Every video goes out with a clear caption and the right hashtags, at the time your customers are scrolling. You never have to open the apps.",
  },
  {
    no: "03",
    title: "A simple report every month",
    body: "At the end of the month you get one short report: what was posted, what people watched, and what we will do better next month. Plain words — no dashboards to learn.",
  },
];

export default async function HomePage() {
  const PACKAGES = await getPackages();
  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero">
        <div className="wrap">
          <p className="label hero-eyebrow">
            <span>
              <span className="no">SMSA</span> — Social media content automation
            </span>
          </p>
          <h1 className="display">
            You run the business. We keep it <em>posting.</em>
          </h1>
          <p className="hero-sub">
            We make ad videos and posts for your business every day — and post them
            for you. You just send photos on WhatsApp.
          </p>
          <div className="hero-ctas">
            <Link href="/start" className="btn btn-accent">
              Start 3 free days
            </Link>
            <Link href="#pricing" className="btn btn-outline">
              See pricing
            </Link>
          </div>
          <p className="hero-note">
            First <b>3 days free</b> · No card · Stop anytime
          </p>
        </div>
      </section>

      {/* ---------- strip ---------- */}
      <div className="strip">
        <div className="wrap strip-inner">
          <span>
            <i>·</i>Daily ad videos
          </span>
          <span>
            <i>·</i>Captions &amp; hashtags
          </span>
          <span>
            <i>·</i>Posted for you
          </span>
          <span>
            <i>·</i>TikTok · Reels · Shorts
          </span>
        </div>
      </div>

      {/* ---------- what do you want to get made ---------- */}
      <section className="section" id="start-here">
        <div className="wrap">
          <p className="label section-head">
            <span>
              <span className="no">01</span> — Start here
            </span>
          </p>
          <h2 className="display section-title">What do you want to get made?</h2>
          <div className="choice-grid">
            {CHOICES.map((c) =>
              c.external ? (
                <a
                  className="choice-card"
                  key={c.no}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="choice-no">{c.no}</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  <span className="choice-arrow">→</span>
                </a>
              ) : (
                <Link className="choice-card" key={c.no} href={c.href}>
                  <span className="choice-no">{c.no}</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  <span className="choice-arrow">→</span>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* ---------- free trial band ---------- */}
      <section className="band">
        <div className="wrap">
          <p className="label">The free trial</p>
          <h2 className="display">
            First 3 days: <em>completely free.</em>
          </h2>
          <p>
            Sign up and your 3 free days start. In these 3 days, get anything made —
            ad videos, shorts, posts — as much as you want. No card, no payment. On
            day 4, you choose a package only if you are happy.
          </p>
          <Link href="/start" className="btn btn-paper">
            Start my 3 free days
          </Link>
        </div>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="section" id="how">
        <div className="wrap">
          <p className="label section-head">
            <span>
              <span className="no">02</span> — How it works
            </span>
          </p>
          <h2 className="display section-title">Three simple steps.</h2>
          <div className="cols-3">
            {STEPS.map((s, i) => (
              <article className="cell" key={s.no}>
                <span className="cell-no">
                  {s.no}
                  {i < STEPS.length - 1 ? <span className="step-arrow"> →</span> : null}
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- services ---------- */}
      <section className="section" id="services" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="label section-head">
            <span>
              <span className="no">03</span> — Services
            </span>
          </p>
          <h2 className="display section-title">
            Everything your accounts need, done daily.
          </h2>
          <div className="cols-3">
            {SERVICES.map((s) => (
              <article className="cell" key={s.no}>
                <span className="cell-no">{s.no}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- pricing ---------- */}
      <section className="section" id="pricing" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="label section-head">
            <span>
              <span className="no">04</span> — Pricing
            </span>
          </p>
          <h2 className="display section-title">Simple packages. Counted in days, not surprises.</h2>
          <table className="price-table">
            <thead>
              <tr>
                <th>Package</th>
                <th>What is included</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {PACKAGES.map((pkg) => (
                <tr key={pkg.id}>
                  <td>
                    <span className="price-plan">{pkg.name}</span>
                    {pkg.tag ? <span className="price-tag">{pkg.tag}</span> : null}
                  </td>
                  <td className="price-includes">{pkg.includes}</td>
                  <td className="price-amount">{priceFor(pkg, "Pakistan")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="price-note">
            Prices are shown in PKR; clients in India and the USA are billed in
            their local currency (INR / USD) at the equivalent rate.
          </p>
          <div className="pricing-cta">
            <p>
              <strong>Every package starts with 3 free days.</strong>
            </p>
            <Link href="/start" className="btn btn-ink">
              Start free first
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
