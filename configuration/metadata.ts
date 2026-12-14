import type { Metadata } from "next";

/**
 * Next.js replaces a parent's `openGraph` as a whole once a page sets its own,
 * so every page spreads these in to keep the site name, locale and fallback image.
 */
export const sharedOpenGraph = {
  siteName: "Hundefreunde Herzogenrath e.V.",
  locale: "de-DE",
  images: {
    url: "/jumbotron/gruppe.jpg",
    width: 1200,
    height: 630,
    alt: "Hundefreunde Herzogenrath - Hundetraining Gruppe",
  },
} satisfies Metadata["openGraph"];
