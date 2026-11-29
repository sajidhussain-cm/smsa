import { priceFor, regionForCountry, WHATSAPP_LINK } from "../../lib/pricing";
import { getPackages } from "../../lib/pricing-server";
import AdPackDemo from "../../components/AdPackDemo";

// Prices can be changed from the admin panel; refresh the cached page
// about once a minute so edits show up without a redeploy.
export const revalidate = 60;

export const metadata = {
  title: "Your trial — SMSA",
};

const DAYS = [
  { label: "Day 1", state: "Today — your first ad", active: true },
  { label: "Day 2", state: "Second ad, posted for you", active: false },
  { label: "Day 3", state: "Third ad — then you decide", active: false },
];

// The /start form passes the chosen label; homepage slugs are mapped too.
const WANT_LABELS = {
  "ad-video": "Ad video",
  shorts: "Shorts & Reels",
  posts: "Daily posts",
};

const WANT_NOUN = {
  "Ad video": "video",
  "Shorts & Reels": "short video",
  "Daily posts": "post",
  "Captions & posts": "post",
};

export default async function WelcomePage({ searchParams }) {
  const PACKAGES = await getPackages();
  const business = String(searchParams?.business || "Your business");
  const country = String(searchParams?.country || "Pakistan");
  const region = regionForCountry(country);
  const wantParam = String(searchParams?.want || "Ad video");
  const want = WANT_LABELS[wantParam] || wantParam;
  const wantNoun = WANT_NOUN[want] || "video";

  const activateText = encodeURIComponent(
    `Assalam o Alaikum, I want to activate an SMSA package for ${business}.`
  );
  const photosText = encodeURIComponent(
    `Assalam o Alaikum, I am ${business}. I signed up for the 3 free days — I picked: ${want}. Here are my product photos.`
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

          <div className="next-step">
            <p className="label">
              <span className="no">Your next step</span>
            </p>
            {want === "Not sure yet" ? (
              <p className="next-step-text">
                You picked: <strong>Not sure yet</strong>. Message us on WhatsApp —
                tell us about your business and we will suggest what to get made
                first, inside your free days.
              </p>
            ) : (
              <p className="next-step-text">
                You picked: <strong>{want}</strong>. Now send your product photos on
                WhatsApp — your first {wantNoun} will be made in your free days.
              </p>
            )}
            <a
              className="btn btn-ink"
              href={`${WHATSAPP_LINK}?text=${photosText}`}
              target="_blank"
              rel="noreferrer"
            >
              Send photos on WhatsApp
            </a>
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
