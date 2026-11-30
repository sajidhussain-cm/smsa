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

const FAQS = [
  {
    q: "What exactly do I have to do?",
    a: "Send us your product photos and prices on WhatsApp once. After that we write, design, caption and post everything — you just watch your pages stay active.",
  },
  {
    q: "Where will my content appear?",
    a: "Video ads go to TikTok, Instagram Reels and YouTube Shorts; photo posts go to your pages. Everything is posted at the times your customers are actually scrolling.",
  },
  {
    q: "What if I don't like a video?",
    a: "Tell us on WhatsApp the same day. We note it, and the next videos follow your feedback. Your pages stay under your control — always.",
  },
  {
    q: "How do the 3 free days work?",
    a: "Sign up, send your photos, and we post for you for 3 days — completely free, no card and no payment. On day 4 you choose a package only if you are happy with the work.",
  },
  {
    q: "How do I pay after the trial?",
    a: "Pick a package and we set it up with you on WhatsApp. Clients in Pakistan are billed in PKR, India in INR and the USA in USD — the same packages, in your own currency.",
  },
  {
    q: "Can I stop anytime?",
    a: "Yes. Packages are counted in the days you have bought. When those days run out you simply don't renew — there is no lock-in and nothing to cancel.",
  },
];

const STATS = [
  { n: "30", label: "posts in a full month" },
  { n: "3", label: "platforms, every post" },
  { n: "3", label: "free days before you pay" },
  { n: "1", label: "WhatsApp chat runs it all" },
];

// "Rs 10,000" over 30 days -> "Rs 333 a day". Derived from the package
// itself, so admin price edits keep it correct automatically.
function perDay(pkg) {
  const amount = Number(String(pkg.prices.PKR).replace(/[^0-9]/g, ""));
  if (!amount || !pkg.days) return null;
  return `Rs ${Math.round(amount / pkg.days).toLocaleString("en-US")} a day`;
}

export default async function HomePage() {
  const PACKAGES = await getPackages();
  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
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

            {/* the product, shown as it ships: today's ad, its caption,
                and the posting ticket — the three things a client gets */}
            <div className="hero-visual" aria-hidden="true">
              <div className="ad-stack">
                <div className="ad-frame" />
                <div className="phone-preview hero-phone">
                  <div className="pp-top">
                    <span>Ad · Day 14</span>
                    <span>TikTok</span>
                  </div>
                  <p className="pp-hook">
                    “New stock just landed — and it sells out fast.”
                  </p>
                  <div>
                    <p className="pp-product">Embroidered kurti — the Eid edit</p>
                    <p className="pp-price">Rs 3,999</p>
                    <p className="pp-offer">Free delivery this week</p>
                    <p className="pp-cta">Order on WhatsApp</p>
                  </div>
                </div>
                <div className="ad-card-post">
                  <p className="label">Today&apos;s caption — written for you</p>
                  <p className="ad-card-post-text">
                    Eid edit is live. Three colours, sizes S–L, stitched to last.
                  </p>
                  <p className="hashtags">#EidEdit #SmallBusiness #ShopLocal</p>
                  <p className="ad-card-post-meta">Instagram · Facebook · TikTok</p>
                </div>
                <div className="ad-ticket">
                  <p className="label">Posted for you</p>
                  <p className="ad-ticket-time">Today, 7:00 PM</p>
                  <p className="ad-ticket-note">While you were closing the shop.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-stats">
            {STATS.map((s) => (
              <div key={s.label}>
                <span className="hero-stat-n">{s.n}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- strip ---------- */}
      <div className="strip marquee">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="strip-inner marquee-group" aria-hidden={copy === 1} key={copy}>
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
              <span>
                <i>·</i>First 3 days free
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- what do you want to get made ---------- */}
      <section className="section" id="start-here">
        <div className="wrap">
          <p className="label section-head" data-reveal>
            <span>
              <span className="no">01</span> — Start here
            </span>
          </p>
          <h2 className="display section-title" data-reveal>What do you want to get made?</h2>
          <div className="choice-grid" data-reveal>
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
        <div className="wrap" data-reveal>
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
          <p className="label section-head" data-reveal>
            <span>
              <span className="no">02</span> — How it works
            </span>
          </p>
          <h2 className="display section-title" data-reveal>Three simple steps.</h2>
          <div className="cols-3" data-reveal>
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
          <p className="label section-head" data-reveal>
            <span>
              <span className="no">03</span> — Services
            </span>
          </p>
          <h2 className="display section-title" data-reveal>
            Everything your accounts need, done daily.
          </h2>
          <div className="cols-3" data-reveal>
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
          <p className="label section-head" data-reveal>
            <span>
              <span className="no">04</span> — Pricing
            </span>
          </p>
          <h2 className="display section-title" data-reveal>Simple packages. Counted in days, not surprises.</h2>
          <table className="price-table" data-reveal>
            <thead>
              <tr>
                <th>Package</th>
                <th>What is included</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {PACKAGES.map((pkg) => (
                <tr key={pkg.id} className={pkg.tag ? "best" : undefined}>
                  <td>
                    <span className="price-plan">{pkg.name}</span>
                    {pkg.tag ? <span className="price-tag">{pkg.tag}</span> : null}
                  </td>
                  <td className="price-includes">{pkg.includes}</td>
                  <td className="price-amount">
                    {priceFor(pkg, "Pakistan")}
                    {perDay(pkg) ? (
                      <span className="price-perday">{perDay(pkg)}</span>
                    ) : null}
                  </td>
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

      {/* ---------- questions ---------- */}
      <section className="section" id="faq" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="label section-head" data-reveal>
            <span>
              <span className="no">05</span> — Questions
            </span>
          </p>
          <h2 className="display section-title" data-reveal>
            Asked by almost every client first.
          </h2>
          <div className="faq-list" data-reveal>
            {FAQS.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="faq-more">
            Something else on your mind?{" "}
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              Ask us on WhatsApp →
            </a>
          </p>
        </div>
      </section>

      {/* ---------- closing ---------- */}
      <section className="closing">
        <div className="wrap" data-reveal>
          <h2 className="display">
            Your shop could be <em>posting</em> tomorrow.
          </h2>
          <p>
            Send your product photos today, and your first posts go out free —
            for 3 days, before you pay anything.
          </p>
          <div className="hero-ctas">
            <Link href="/start" className="btn btn-accent">
              Start 3 free days
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Talk on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
