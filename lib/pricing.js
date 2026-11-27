// SMSA pricing — single source of truth.
// Edit prices here; every page (landing, welcome) reads from this file.
//
// PKR is the canonical price list. INR / USD are the local-currency
// equivalents billed to clients in India and the USA — adjust them here
// when exchange rates or regional pricing change.

export const PACKAGES = [
  {
    id: "days-10",
    name: "10 days",
    days: 10,
    includes: "10 daily ad videos · captions & hashtags · posting included",
    prices: {
      PKR: "Rs 5,000",
      INR: "₹1,499",
      USD: "$19",
    },
  },
  {
    id: "days-20",
    name: "20 days",
    days: 20,
    includes: "20 daily ad videos · captions & hashtags · posting included",
    prices: {
      PKR: "Rs 8,000",
      INR: "₹2,399",
      USD: "$29",
    },
  },
  {
    id: "month-30",
    name: "Full month",
    days: 30,
    tag: "Best value",
    includes: "30 daily ad videos · captions & hashtags · posting · monthly summary",
    prices: {
      PKR: "Rs 10,000",
      INR: "₹2,999",
      USD: "$39",
    },
  },
];

// Country (as chosen on the /start form) -> billing currency.
export const REGIONS = {
  Pakistan: { currency: "PKR", label: "PKR" },
  India: { currency: "INR", label: "INR" },
  USA: { currency: "USD", label: "USD" },
  Other: { currency: "PKR", label: "PKR" },
};

export function regionForCountry(country) {
  return REGIONS[country] || REGIONS.Pakistan;
}

export function priceFor(pkg, country) {
  const { currency } = regionForCountry(country);
  return pkg.prices[currency] || pkg.prices.PKR;
}

export const FREE_TRIAL_DAYS = 3;
export const WHATSAPP_LINK = "https://wa.me/923326823688";
