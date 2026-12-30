// Single source of truth for blog posts. Add an entry here, then create
// src/app/blog/<slug>/page.tsx with the article body.

// The bare domain redirects to www, so canonical URLs use www.
export const SITE_URL = "https://www.paidcreative.com";

export type Post = {
  slug: string;
  title: string;
  description: string;
  author: string;
  /** ISO dates (YYYY-MM-DD) */
  published: string;
  updated: string;
};

export const agenciesPost: Post = {
  slug: "best-brand-performance-marketing-agencies-consumer-goods",
  title: "The Best Brand and Performance Marketing Agencies for Consumer Goods (2027)",
  description:
    "Nine agencies that build consumer brands and drive sales, compared by fit, proof, and published pricing. Plus how to choose one, from founders who hired agencies too.",
  author: "Madison Hofmeester",
  published: "2026-12-30",
  updated: "2026-12-30",
};

export const posts: Post[] = [agenciesPost];

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
