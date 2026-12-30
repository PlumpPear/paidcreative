import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { SITE_URL } from "./blog/posts";
import "./globals.css";

const siteTitle = "Paid Creative — Branded Lifestyle Creative That Scales";
const siteDescription =
  "Improve Meta ROAS in 2 weeks through better creative and a merchandising focused account structure.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: SITE_URL,
    siteName: "Paid Creative",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

// Tells search engines and AI tools who runs the site.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Paid Creative",
  legalName: "Paid Creative LLC",
  url: SITE_URL,
  logo: `${SITE_URL}/paid-creative-pigeon-logo.png`,
  description:
    "Branded lifestyle creative agency offering creative strategy, video production, and media buying for consumer brands.",
  sameAs: ["https://www.linkedin.com/company/paid-creative/"],
  founder: [
    { "@type": "Person", name: "Madison Hofmeester" },
    { "@type": "Person", name: "Sam Hodgman" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Epilogue:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        {children}
        <Footer />
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
