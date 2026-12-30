import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { posts } from "./blog/posts";

const pages = [
  "",
  "/about",
  "/case-studies",
  "/birddogs",
  "/bluechew",
  "/the-perfect-jean",
  "/blog",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.updated,
    })),
  ];
}
