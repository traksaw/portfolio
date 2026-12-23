import type { Metadata } from "next"

/* ──────────────────────────────────────────────────────────
 * Canonical site address. The single place to change it.
 *
 * Used by metadataBase (layout.tsx), sitemap.ts, and robots.ts.
 * No trailing slash, so paths join as `${SITE_URL}/about`.
 * ────────────────────────────────────────────────────────── */

export const SITE_URL = "https://waskarpaulino.com"
export const SITE_NAME = "Waskar Paulino"

/* Page metadata with link-preview tags (Open Graph for LinkedIn, Slack,
 * iMessage; Twitter card for X). Next.js replaces, not merges, a parent's
 * openGraph object, so each page sets its own title and description here.
 * That also drops the share image a page would inherit from
 * app/opengraph-image.tsx, so it is named here again. */
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Waskar Paulino: software engineer, speaker and DJ in Philadelphia",
}
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`
  return {
    title,
    description,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@r_ksaw",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
  }
}
