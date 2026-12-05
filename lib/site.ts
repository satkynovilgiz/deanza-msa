import type { Metadata } from "next";

// The public address of the site, used for share previews, the sitemap and canonical links.
// Set NEXT_PUBLIC_SITE_URL when deploying (e.g. https://deanzamsa.org). On Vercel the production URL is used automatically.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "A mosque seen through a gold arch at sunset, beside the words De Anza MSA, the Muslim Student Association at De Anza College",
};

/** Title, description, canonical link and share preview for one page. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · De Anza MSA`, description, url: path, siteName: "De Anza MSA", type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: `${title} · De Anza MSA`, description, images: [OG_IMAGE.url] },
  };
}
