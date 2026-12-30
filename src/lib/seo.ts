import type { Metadata } from "next";
import { SITE_URL } from "@/app/blog/posts";

const image = { url: `${SITE_URL}/opengraph-image.png`, width: 1200, height: 630 };

/** Search and link-preview metadata for one page. */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      url,
      siteName: "Paid Creative",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
