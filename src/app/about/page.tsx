import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/about",
  "About Paid Creative | Madison Hofmeester & Sam Hodgman",
  "Madison and Sam helped build birddogs from $0 to $50M. Their agency, Paid Creative, handles creative strategy, ad production, and media buying for DTC brands.",
);

function AboutLetter() {
  return (
    <section className="about-letter">
      <div className="about-letter-content fade-in-up">
        <h1 className="about-heading">Who we are</h1>
        <p className="about-subheading">
          We&apos;re founders who built the agency we wish we had.
        </p>

        <figure className="about-photo">
          <Image
            src="/paid_creative_team.jpg"
            alt="Five smiling people in matching blue shirts stacked in a pile on the grass, with arrows pointing out Madison and Sam"
            width={1500}
            height={1000}
            sizes="(max-width: 768px) 100vw, 680px"
            priority
          />
          <svg viewBox="0 0 1500 1000" aria-hidden="true">
            <text x="334" y="137" textAnchor="end">Madison</text>
            <path d="M352 116 C396 128 402 200 386 268 M363 238 L385 272 L414 246" />
            <text x="95" y="335" textAnchor="middle">Sam</text>
            <path d="M95 358 C100 410 145 432 212 426 M184 400 L216 426 L186 454" />
          </svg>
        </figure>

        <div className="about-body">
          <p>
            Paid Creative is run by Sam and Madison, Co-Founder and CMO of{" "}
            <strong>birddogs</strong>, a DTC apparel brand we launched and
            scaled over the last decade through paid advertising.
          </p>

          <h2>Why we exist</h2>
          <p>
            We didn&apos;t use agencies when building birddogs. Most
            agencies tell you how to grow your brand yet they&apos;ve never
            owned one themselves.
          </p>
          <p>
            So we built an agency we would&apos;ve hired, one that
            operates like an owner, not a vendor.
          </p>
          <p>We&apos;re a hands-on, founder-led service.</p>

          <h2>Our approach</h2>
          <p>
            Creative is the biggest driver of paid performance. We approach
            advertising with a focus on results and long-term brand equity
            through: <strong>creative strategy, ad production, and media buying.</strong>
          </p>

          <h2>Who we work with</h2>
          <p>
            We take on a limited number of partners so we can stay deeply
            involved. If you&apos;re a DTC brand spending more than $5M+
            annually on paid advertising and looking to improve your creative
            team, send us a note.
          </p>

          <div className="about-signoff">
            <p>Thanks,</p>
            <Image
              src="/paid_creative_signatures.png"
              alt="Sam Hodgman & Madison Hofmeester signatures"
              width={320}
              height={80}
              className="about-signatures"
            />
            <p className="about-names">Sam Hodgman &amp; Madison Hofmeester</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <main>
      <AboutLetter />
    </main>
  );
}
