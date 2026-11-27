import Link from "next/link";
import { PACKAGES, priceFor } from "../lib/pricing";

const SERVICES = [
  {
    no: "01",
    title: "Daily ad videos",
    body: "A new vertical ad for your product every day — a showcase, a sale announcement, or a wholesale call-to-action. Made for TikTok, Reels and Shorts, with your business name on every frame.",
  },
  {
    no: "02",
    title: "Captions & posting",
    body: "Every video goes out with a written caption, the right hashtags, and at the hour your customers are actually scrolling. You never have to open the apps.",
  },
  {
    no: "03",
    title: "A monthly summary",
    body: "One short report at the end of the month: what was posted, what people watched, and what we will do better next month. No jargon, no dashboards to learn.",
  },
];

const STEPS = [
  {
    no: "Step 1",
    title: "Send photos on WhatsApp",
    body: "Product photos and a price. That is all we need from you — two minutes, from the shop counter.",
  },
  {
    no: "Step 2",
    title: "We make your daily videos",
    body: "Script, voiceover, music and editing, done the same day. A different ad every day — never a repeat.",
  },
  {
    no: "Step 3",
    title: "Posted on schedule",
    body: "Your accounts stay active every single day, at the times your customers check. You just sell.",
  },
];

export default function HomePage() {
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
            SMSA makes a fresh ad video for your business every day — with captions,
            hashtags and posting included. Built for busy shop owners, wholesalers
            and online sellers who have no time to film, edit or upload.
          </p>
          <div className="hero-ctas">
            <Link href="/start" className="btn btn-accent">
              Start 3 days free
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

      {/* ---------- services ---------- */}
      <section className="section" id="services">
        <div className="wrap">
          <p className="label section-head">
            <span>
              <span className="no">01</span> — Services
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

      {/* ---------- how it works ---------- */}
      <section className="section" id="how" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="label section-head">
            <span>
              <span className="no">02</span> — How it works
            </span>
          </p>
          <h2 className="display section-title">Two minutes from you. The rest is ours.</h2>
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

      {/* ---------- pricing ---------- */}
      <section className="section" id="pricing" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="label section-head">
            <span>
              <span className="no">03</span> — Pricing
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
            New accounts start with <strong>3 free days</strong> — no card required. Prices are
            shown in PKR; clients in India and the USA are billed in their local currency
            (INR / USD) at the equivalent rate.
          </p>
        </div>
      </section>

      {/* ---------- free trial band ---------- */}
      <section className="band">
        <div className="wrap">
          <p className="label">The offer</p>
          <h2 className="display">
            First 3 days free. <em>No card.</em>
          </h2>
          <p>
            We make your videos for three days, free. On day 4, you decide — keep going
            with a package, or stop. Nothing is charged without your word.
          </p>
          <Link href="/start" className="btn btn-paper">
            Start your 3 free days
          </Link>
        </div>
      </section>
    </>
  );
}
