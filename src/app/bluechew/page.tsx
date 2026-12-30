import type { Metadata } from "next";
import {
  Approach,
  BrandShowcase,
  Challenge,
  Contact,
  ContextStrip,
  Hero,
  Results,
  VerticalVideo,
} from "@/components/CaseStudy";
import { logos } from "@/lib/logos";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/bluechew",
  "BlueChew Case Study: Branded Comedy Ads | Paid Creative",
  "How Paid Creative made branded comedy ads for BlueChew that ranked in its top 10 for spend and purchases within a week, competing with UGC and offer ads.",
);

const videoIds = [
  "sqsBkqhVyHQ",
  "qnDP3MYZQm8",
  "ynfPhxvGFLo",
  "OHHBTPmsGWY",
  "4EkxvfUIIgA",
  "bY7YZQqRJ7o",
  "V86KEX9uGTg",
  "GoVR5i8NIcs",
];

const details = [
  { label: "Industry", value: "Men’s Health" },
  { label: "Main Platforms", value: "Meta, YouTube" },
  { label: "Timeline", value: "2026" },
  { label: "Our Role", value: "Performance & Branded Creative Production" },
];

const steps = [
  {
    number: "01",
    title: "High Quality Branded Content",
    description:
      "Each and every concept was custom scripted, cast, shot and edited with BlueChew in mind. We married custom production with e-commerce best practices, shooting each concept in a way to get several storylines and test different hooks, value props and call to actions.",
  },
  {
    number: "02",
    title: "UGC Support",
    description:
      "Alongside each and every higher production shoot, we filmed quicker UGC scripts and high quality b-roll to supplement the more polished shots on goal. Each shoot resulted in a variety of concepts to increase the likelihood of finding a winner.",
  },
  {
    number: "03",
    title: "Fresh Ideas Plus Remixing",
    description:
      "Learnings from the previous month and the rest of BlueChew's portfolio are constantly evaluated to improve our future creative. We also throw in some totally net new ideas and concepts to keep things fresh. Making effective advertising is a blend of art and (data) science.",
  },
];

const stats = [
  {
    value: "100M",
    label: "Conversion Objective Impressions",
    description: "Over $100k in spend on our ads within 30 days",
  },
  {
    value: "3",
    label: "Hero Ads",
    description: "Top 10 conversion driving ads in the entire portfolio",
  },
  {
    value: "1",
    label: "Month Till First Delivery",
    description:
      "5 net new scripted, cast, produced and edited concepts with 15 final assets total",
  },
  {
    value: "6",
    label: "Month Contract Renewal",
    description: "Expanded scope and timeline quickly",
  },
];

export default function Bluechew() {
  return (
    <main>
      <Hero logo={logos.bluechew} brand="BlueChew" className="casestudy-hero--sm casestudy-hero--bluechew">
        How comedy drove 100M+ impressions and account-leading
        performance for America&rsquo;s #1 men&rsquo;s health brand
      </Hero>
      <ContextStrip details={details} />
      <Challenge>
        <p>
          BlueChew is a $400M+ men&apos;s health brand spending millions a WEEK on
          paid media. They hired Paid Creative to do one thing: make
          branded-comedy ads that build the brand AND convert.
        </p>
        <p>
          Within 30 days we delivered 15 finished ads across 5 distinct
          production shoots. A week after launching the first batch of creative
          it was clear we had produced several winners. Multiple of our ads
          landed in the top 10 spend &amp; purchase volume reports within a week,
          upsetting creative that had been running for months.
        </p>
        <p>
          <strong>The results: a 6 month contract renewal after 1 month of
          deliverables</strong> that allowed us to double down on production quality, talent, and
          editing. Every single batch of creative has produced a top 25% creative
          by spend and purchase volume in their portfolio.
        </p>
      </Challenge>
      <BrandShowcase>
        <div className="casestudy-brand-body">
          <p>
            BlueChew came to us wanting ads that were memorable AND drove
            conversions. Plenty of agencies will swear this can&apos;t happen.
            They&apos;ll tell you brand and performance can&apos;t live inside the
            same Meta campaign because they are afraid their ads won&apos;t be able
            to compete with bottom of funnel UGC or Offer driven ads.
          </p>
          <p>
            We&apos;ve spent our careers crafting brand building assets that compete
            with bottom of funnel creative.
          </p>
          <p>
            BlueChew wanted a moat built on brand. You could try to copy their
            product, but you can&apos;t copy their brand memorability. That&apos;s
            what Paid Creative does better than anyone: our creative stops men
            mid-scroll and pops in their heads when it&apos;s time to buy.
          </p>
        </div>
        <div className="casestudy-brand-grid">
          {videoIds.map((id, i) => (
            <VerticalVideo key={id} id={id} title={`BlueChew branded video ${i + 1}`} />
          ))}
        </div>
      </BrandShowcase>
      <Approach steps={steps} />
      <Results stats={stats} />
      {/* Testimonial hidden for now. It was the Peter Baldwin quote from /birddogs. */}
      <Contact />
    </main>
  );
}
