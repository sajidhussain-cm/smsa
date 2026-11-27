# SMSA — platform v1

SMSA is a social media content automation agency for busy businesses:
a fresh ad video every day, with captions, hashtags and posting included.
This repo is the v1 web platform — landing page, free-trial signup, and a
client welcome page with a working ad-pack demo.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

## Pages

| Route      | What it does                                                                 |
| ---------- | ---------------------------------------------------------------------------- |
| `/`        | Landing page — services, how it works, pricing, 3-day free trial offer.      |
| `/start`   | Free-trial form (business, owner, WhatsApp, country, business type).         |
| `/welcome` | Trial dashboard: day 1 of 3, package table, "Create today's ad" demo.        |
| `/api/trial` | POST endpoint — stores trial signups in `data/trials.json`.                |

## Where things live

```
app/
  layout.js          Root layout — fonts (Fraunces + Archivo), header, footer
  globals.css        The whole design system (paper / ink / vermillion)
  page.js            Landing page
  start/page.js      Free-trial form (client component)
  welcome/page.js    Trial dashboard (reads ?business=&country= from the form)
  api/trial/route.js Trial signup store (JSON file, v1)
components/
  Header.js          Wordmark + nav
  Footer.js          Footer with WhatsApp CTA
  AdPackDemo.js      Product details in -> complete ad pack out (templates)
lib/
  pricing.js         ALL prices and packages — edit prices here only
data/
  trials.json        Created at runtime; one record per trial signup
```

## Design rules (do not break)

Warm paper `#F7F4EE`, ink `#16130E`, one accent — vermillion `#E4572E`.
Fraunces for headlines, Archivo for UI. Hairline rules, numbered sections,
ruled pricing tables. No gradients, no glassmorphism, no glow shadows,
no generic tech palette. It should look like a person designed it.

## Pricing model

- Packages are counted in days: 10 days Rs 5,000 · 20 days Rs 8,000 ·
  full month (30 days) Rs 10,000 (PKR canonical, in `lib/pricing.js`).
- Every new account gets its **first 3 days free**; day 4 is paid only.
- Regional billing: Pakistan PKR, India INR, USA USD — equivalents live
  in `lib/pricing.js` and are shown automatically from the signup country.

## Still stubbed in v1

- **Payments** are manual — the client picks a package and activation
  happens over WhatsApp (see the note on `/welcome`).
- **Accounts/auth** — no login yet; `/welcome` is reached right after the
  trial form and personalised from the query string.
- **Video rendering** — the ad-pack demo produces the full pack (hook,
  voiceover script, on-screen text, caption + hashtags); finished videos
  are produced by the SMSA team pipeline, not rendered in the browser.
