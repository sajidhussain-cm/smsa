import { PACKAGES, priceFor, regionForCountry, WHATSAPP_LINK } from "../../lib/pricing";
import AdPackDemo from "../../components/AdPackDemo";

export const metadata = {
  title: "Your trial — SMSA",
};

const DAYS = [
  { label: "Day 1", state: "Today — your first ad", active: true },
  { label: "Day 2", state: "Second ad, posted for you", active: false },
  { label: "Day 3", state: "Third ad — then you decide", active: false },
];

export default function WelcomePage({ searchParams }) {
  const business = String(searchParams?.business || "Your business");
  const country = String(searchParams?.country || "Pakistan");
  const region = regionForCountry(country);

  const activateText = encodeURIComponent(
    `Assalam o Alaikum, I want to activate an SMSA package for ${business}.`
  );

  return (
    <>
      {/* ---------- trial status ---------- */}
      <section className="dash-head">
        <div className="wrap">
          <p className="label">
            <span className="no">Your trial</span> — Day 1 of 3
          </p>
          <h1 className="display">
            Your 3 free days have <em>started.</em>
          </h1>
          <p>
            Welcome, {business}. For the next three days we make one ad video for your
            business, every day — free. Send us your product photos on WhatsApp and
            tomorrow&apos;s video is made from your own products.
          </p>
          <div className="day-track">
            {DAYS.map((d) => (
              <div className={`day-cell${d.active ? " active" : ""}`} key={d.label}>
                <p className="d-label">{d.label}</p>
                <p className="d-state">{d.state}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- packages ---------- */}
      <section className="section">
        <div className="wrap">
          <p className="label section-head">
            <span>
              <span className="no">01</span> — When you are ready
            </span>
          </p>
          <h2 className="display section-title">Pick a package on day 4 — only if it earned its keep.</h2>
          <table className="price-table">
            <thead>
              <tr>
                <th>Package</th>
                <th>What is included</th>
                <th>Price ({region.label})</th>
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
                  <td className="price-amount">{priceFor(pkg, country)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="price-note">
            Payment is manual for now — no card, no auto-charge. When you pick a
            package, <strong>we will WhatsApp you to activate it</strong> and confirm
            before anything is charged.
          </p>
          <div style={{ marginTop: 26 }}>
            <a
              className="btn btn-ink"
              href={`${WHATSAPP_LINK}?text=${activateText}`}
              target="_blank"
              rel="noreferrer"
            >
              Activate a package on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ---------- ad demo ---------- */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="label section-head">
            <span>
              <span className="no">02</span> — Today&apos;s ad
            </span>
          </p>
          <h2 className="display section-title">Create today&apos;s ad.</h2>
          <p className="muted" style={{ maxWidth: "58ch", marginTop: -26, marginBottom: 34, fontSize: 16.5 }}>
            This is exactly how it works: a product, a price, a style — and a complete
            ad pack comes out. In your trial, our team turns this pack into the finished
            video and posts it for you.
          </p>
          <AdPackDemo businessName={business} />
        </div>
      </section>
    </>
  );
}
