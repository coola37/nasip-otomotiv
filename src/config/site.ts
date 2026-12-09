/**
 * Single source of truth for all business (NAP) information.
 * Never hardcode phone / address / hours anywhere else.
 */

export const siteConfig = {
  name: "Nasip Otomotiv",
  legalName: "Nasip Otomotiv",
  tagline: "Renault ve Dacia Yedek Parça",
  description:
    "Nasip Otomotiv, Bursa Osmangazi'de Renault ve Dacia marka araçlar için yedek parça satışı yapar. Alt takım, motor, fren ve daha fazlası — parça sormak artık tek tık.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nasipotomotiv.com",
  locale: "tr",

  phone: {
    display: "0532 732 21 75",
    tel: "+905327322175",
  },

  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "905327322175",

  address: {
    full: "Fatih Mahallesi, Etibank Caddesi No:223, Osmangazi / Bursa",
    short: "Etibank Cad. No:223, Osmangazi / Bursa",
    street: "Fatih Mahallesi, Etibank Caddesi No:223",
    district: "Osmangazi",
    city: "Bursa",
    country: "TR",
  },

  /** Approximate coordinates from OpenStreetMap geocoding — verify before launch. */
  geo: {
    lat: 40.2074,
    lng: 29.0545,
  },

  social: {
    // Fill when the business has a Google Business Profile / Instagram etc.
    sameAs: [] as string[],
  },
} as const;

export const openingHours = {
  timezone: "Europe/Istanbul",
  /** 0 = Sunday, 1 = Monday ... 6 = Saturday */
  days: {
    0: null, // Sunday closed
    1: { open: "09:00", close: "19:00" },
    2: { open: "09:00", close: "19:00" },
    3: { open: "09:00", close: "19:00" },
    4: { open: "09:00", close: "19:00" },
    5: { open: "09:00", close: "19:00" },
    6: { open: "09:00", close: "19:00" },
  },
} as const;

/** Neutral, always-true summary used for SSR output (avoids hydration mismatch). */
export const HOURS_SUMMARY = "Pzt–Cmt 09:00–19:00 · Pazar kapalı";

const mapsQuery = encodeURIComponent(
  `Nasip Otomotiv, ${siteConfig.address.street}, ${siteConfig.address.district}/${siteConfig.address.city}`
);

export const mapEmbedUrl = `https://maps.google.com/maps?q=${mapsQuery}&z=16&output=embed`;
export const mapDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

export function whatsappUrl(text: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const GENERAL_WHATSAPP_MESSAGE =
  "Merhaba, Nasip Otomotiv web sitesinden bilgi almak istiyorum.";
