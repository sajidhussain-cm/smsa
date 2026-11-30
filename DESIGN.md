---
name: SMSA
version: 1
description: >
  Editorial agency identity for SMSA — social media content automation for
  busy businesses. A printed-broadsheet feel: white paper, near-black ink,
  one vermillion accent, serif display type with a grotesque UI face,
  hairline rules and numbered sections. Type and layout do the work;
  there are no gradients, no glass, no glow shadows, no stock tech palette.
colors:
  paper: "#FFFFFF"
  ink: "#16130E"
  accent: "#E4572E"
  line: "rgba(22, 19, 14, 0.16)"
  line-strong: "rgba(22, 19, 14, 0.38)"
  muted: "rgba(22, 19, 14, 0.64)"
  paper-dim: "rgba(255, 255, 255, 0.62)"
  paper-line: "rgba(255, 255, 255, 0.22)"
typography:
  display:
    family: "Fraunces, Georgia, 'Times New Roman', serif"
    weight: 560
    letter-spacing: "-0.015em"
    line-height: 1.02
    notes: "Headlines. Italic at weight 480 for the one emphasised phrase."
  body:
    family: "Archivo, Helvetica, Arial, sans-serif"
    size: 16px
    line-height: 1.55
  label:
    family: "Archivo, Helvetica, Arial, sans-serif"
    size: 11px
    weight: 600
    letter-spacing: "0.22em"
    transform: uppercase
    notes: "Section eyebrows and table headers. The section number takes the accent colour."
spacing:
  wrap: "1180px max, 28px side padding"
  section: "78px top and bottom"
  radius: "2px everywhere — corners stay almost square"
motion:
  library: "GSAP + ScrollTrigger (entrance and scroll reveals only)"
  rules:
    - "One hero entrance on load: eyebrow, headline, sub, CTAs, then the ad cards stagger in."
    - "Sections rise 24px and fade as they enter; nothing bounces, nothing loops except the services marquee."
    - "prefers-reduced-motion disables all of it — content is simply there."
    - "Hover: cards lift 2px, buttons invert ink/accent, arrows take the accent colour."
components:
  button:
    style: "Uppercase Archivo 13px/600, 15px 26px padding, 1px solid border, 2px radius"
    variants: "accent (vermillion fill), ink (black fill), outline (transparent), paper (white fill on ink bands)"
  price-table:
    style: "Ruled table, hairline row borders, serif plan names, vermillion serif amounts, 'Best value' row washed in ink at 3%"
  phone-card:
    style: "The product shown as it ships: 9/16 ink-black card, small-caps platform row, italic serif hook, serif product name, vermillion price, hairline CTA rule"
  band:
    style: "Full ink band for the free-trial offer — the one dark section on the page"
---

# SMSA — design identity

## Who this is for

Owners of small and mid-size businesses — shops, cafés, clothing brands,
salons — who know they should post every day and never find the time.
The site speaks plainly, in short sentences, and never sounds like a
software company. If a line could sit on any SaaS landing page, rewrite it.

## The look, in one paragraph

A well-set newspaper page that happens to sell a service. White paper,
near-black ink, and a single vermillion used sparingly: section numbers,
prices, the primary button, small ticks of emphasis. Fraunces carries
every headline (one italic phrase per headline at most); Archivo carries
everything else. Sections are numbered like chapters — `01 — Start here`,
`02 — How it works` — and separated by hairline rules, not boxes or
shadows.

## What makes it SMSA and not another project

- **The product is shown, not described.** The hero carries the actual
  deliverable — phone-format ad cards with a hook, a product and a price,
  plus the "posted for you" ticket. Every other project in the portfolio
  leads with photography or product renders; SMSA leads with the artefact
  it sells.
- **No other site in the portfolio uses vermillion or Fraunces.** Stackloria
  is crimson/Fraunces-editorial in a different register; SMSA is the
  broadsheet register: rules, numbers, tables.
- **The admin panel** shares the paper/ink/vermillion system but is laid
  out as a working desk (ruled tables, small-caps labels) and has its own
  shell — it must never be restyled to match another project's panel.

## Rules that do not bend

1. Backgrounds are full white (`#FFFFFF`). Ink bands are allowed as
   sections; tinted page backgrounds are not.
2. One accent only. No second brand colour, no gradients anywhere.
3. Prices live in `lib/pricing.js` and nowhere else. Never hardcode a
   price into a component.
4. Every call to action ends at WhatsApp or `/start`. No dead buttons.
5. Motion is seasoning: entrance + reveal + marquee. If removing an
   animation loses no meaning, remove it.
