"use client";

import { useState } from "react";

// Demo of the SMSA product loop: product details in, a complete ad pack out.
// Templates are deliberately plain and editable — v1 does not render video.

const STYLES = {
  showcase: "Product Showcase",
  sale: "Sale Offer",
  wholesale: "Wholesale CTA",
};

function money(v) {
  const s = String(v || "").trim();
  if (!s) return "";
  return /^[0-9]/.test(s) ? `Rs ${s}` : s;
}

function buildPack(f, business) {
  const name = f.name.trim() || "Your Product";
  const price = money(f.price) || "Rs —";
  const offer = f.offer.trim();
  const biz = business || "Your Business";
  const bizTag = `#${biz.replace(/[^a-zA-Z0-9]/g, "")}`;

  if (f.style === "sale") {
    return {
      styleLabel: STYLES.sale,
      hook: offer ? `${offer} — on the ${name}.` : `Price drop: the ${name} is now ${price}.`,
      voiceover: [
        `Sale is on at ${biz}.`,
        `The ${name} — now ${price}. It has never been at this price.`,
        offer ? `${offer}. But only while the stock lasts.` : "But only while the stock lasts.",
        "Send us a message on WhatsApp before the price goes back up.",
      ],
      screen: ["Sale — limited days", name, price],
      caption: `Sale alert. The ${name} is ${price} at ${biz}. ${offer ? offer + ". " : ""}When it is gone, it is gone — order on WhatsApp.`,
      hashtags: ["#SaleAlert", "#PriceDrop", "#PakistanShopping", "#ShopLocal", bizTag],
      name,
      price,
      offerLine: offer || "Limited days only",
    };
  }

  if (f.style === "wholesale") {
    return {
      styleLabel: STYLES.wholesale,
      hook: `Shop owners — the ${name} is open for wholesale.`,
      voiceover: [
        `For shops and resellers: the ${name}, direct from ${biz}.`,
        "Ready stock, sizes sorted, packed for resale.",
        offer ? `This week for bulk orders: ${offer}.` : "Bulk rates that leave room for your margin.",
        `${price} at retail — message us on WhatsApp for the wholesale list.`,
      ],
      screen: ["Wholesale open", name, "Bulk rates on WhatsApp"],
      caption: `Wholesale open: the ${name} for shops and resellers, direct from ${biz}. Ready stock, bulk rates, delivery across Pakistan. Message us for the rate list.`,
      hashtags: ["#Wholesale", "#WholesalePakistan", "#Reseller", "#SmallBusiness", bizTag],
      name,
      price,
      offerLine: offer || "Bulk rates on WhatsApp",
    };
  }

  return {
    styleLabel: STYLES.showcase,
    hook: `Stop scrolling — the ${name} just landed.`,
    voiceover: [
      `This is the ${name}, at ${biz}.`,
      "Look at the finish. Every detail is made to be noticed.",
      offer ? `And right now — ${offer}.` : "Honest price, proper quality. Nothing less.",
      `Yours for ${price}. Message us on WhatsApp to order.`,
    ],
    screen: [name, price, "Order on WhatsApp"],
    caption: `${name} — now at ${biz}. ${offer ? offer + ". " : ""}Order on WhatsApp; delivery across Pakistan.`,
    hashtags: ["#NewArrival", "#SmallBusiness", "#ShopLocal", "#PakistanShopping", bizTag],
    name,
    price,
    offerLine: offer || "Order on WhatsApp",
  };
}

const DEFAULTS = {
  name: "Emerald Stone Khussa",
  price: "2,999",
  offer: "Free delivery this week",
  style: "showcase",
};

export default function AdPackDemo({ businessName }) {
  const business = businessName || "4B Traders";
  const [fields, setFields] = useState(DEFAULTS);
  const [pack, setPack] = useState(() => buildPack(DEFAULTS, business));

  function set(field) {
    return (e) => setFields((f) => ({ ...f, [field]: e.target.value }));
  }

  return (
    <div>
      <form
        className="demo-form"
        onSubmit={(e) => {
          e.preventDefault();
          setPack(buildPack(fields, business));
        }}
      >
        <div className="field">
          <label htmlFor="p-name">Product name</label>
          <input id="p-name" type="text" value={fields.name} onChange={set("name")} />
        </div>
        <div className="field">
          <label htmlFor="p-price">Price</label>
          <input id="p-price" type="text" value={fields.price} onChange={set("price")} />
        </div>
        <div className="field">
          <label htmlFor="p-offer">Offer (optional)</label>
          <input id="p-offer" type="text" value={fields.offer} onChange={set("offer")} />
        </div>
        <div className="field">
          <label htmlFor="p-style">Ad style</label>
          <select id="p-style" value={fields.style} onChange={set("style")}>
            {Object.entries(STYLES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <button type="submit" className="btn btn-ink" style={{ width: "100%" }}>
            Generate ad pack
          </button>
        </div>
      </form>

      <div className="adpack">
        <div className="adpack-head">
          <span className="label">
            Ad pack — <span style={{ color: "var(--accent)" }}>{pack.styleLabel}</span>
          </span>
          <span className="label" style={{ color: "var(--muted)" }}>
            {business}
          </span>
        </div>
        <div className="adpack-body">
          <div className="phone-preview">
            <div className="pp-top">
              <span>{business}</span>
              <span>Ad · 0:30</span>
            </div>
            <p className="pp-hook">{pack.hook}</p>
            <div>
              <p className="pp-product">{pack.name}</p>
              <p className="pp-price">{pack.price}</p>
              <p className="pp-offer">{pack.offerLine}</p>
            </div>
            <p className="pp-cta">Order on WhatsApp</p>
          </div>

          <div className="adpack-details">
            <div className="pack-block">
              <h4>
                <span>·</span> Hook line
              </h4>
              <p>{pack.hook}</p>
            </div>
            <div className="pack-block">
              <h4>
                <span>·</span> Voiceover script
              </h4>
              <div className="voiceover">
                {pack.voiceover.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>
            <div className="pack-block">
              <h4>
                <span>·</span> On-screen text
              </h4>
              <ul>
                {pack.screen.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
            <div className="pack-block">
              <h4>
                <span>·</span> Caption &amp; hashtags
              </h4>
              <p>{pack.caption}</p>
              <p className="hashtags">{pack.hashtags.join(" ")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
