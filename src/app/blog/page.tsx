import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, posts, SITE_URL } from "./posts";

export const metadata: Metadata = {
  title: "Blog | Paid Creative",
  description:
    "Notes on brand, performance creative, and paid advertising for consumer brands.",
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default function Blog() {
  return (
    <main className="blog">
      <div className="blog-content">
        <h1 className="blog-title">Blog</h1>
        <ul className="blog-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="blog-list-link">
                <h2>{post.title}</h2>
                <p>{post.description}</p>
                <time dateTime={post.published}>{formatDate(post.published)}</time>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
