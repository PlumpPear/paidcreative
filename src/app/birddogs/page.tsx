import type { Metadata } from "next";
import {
  Approach,
  BrandShowcase,
  Challenge,
  Contact,
  ContextStrip,
  Hero,
  Results,
  Testimonial,
  YouTubeVideo,
} from "@/components/CaseStudy";
import { logos } from "@/lib/logos";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/birddogs",
  "birddogs Case Study: $0 to $50M in 5 Years | Paid Creative",
  "How Paid Creative's founders helped take birddogs from $0 to $50M in annual revenue in five years, with no outside funding and more than 10,000 ads.",
);

const videoIds = [
  "eLDNi4Mr9Mw",
  "jH8bvuqSjgg",
  "xCisGywMfA0",
  "eWXpTNNRKuo",
];

const details = [
  { label: "Industry", value: "Men\u2019s Activewear" },
  { label: "Main Platforms", value: "Meta, TV, YouTube" },
  { label: "Timeline", value: "2015 \u2013 2019" },
  { label: "Our Role", value: "Founding Team, Creative & Media" },
];

const steps = [
  {
    number: "01",
    title: "Creative Sprints, Not Campaigns",
    description:
      "We ran weekly production cycles like a dev team: scripting, shooting, and editing 20\u201350 ad variations per week. Every concept was built to test a single variable: hook, offer, format, or audience angle.",
  },
  {
    number: "02",
    title: "Test Fast, Scale Winners",
    description:
      "New concepts launched weekly. This cycle ran every week for five years. We produced well over 10,000 creatives total.",
  },
  {
    number: "03",
    title: "From Performance Ads to Primetime TV",
    description:
      "As Meta scaled, we brought the same direct response discipline to television. We aired primetime commercials on ESPN, CNN, and Golf Channel. Every TV spot was built to convert, not just build awareness.",
  },
];

const stats = [
  {
    value: "$50M+",
    label: "Annual Revenue",
    description: "From zero to eight figures in five years, bootstrapped",
  },
  {
    value: "$58M+",
    label: "Ad Spend Managed",
    description: "Deployed profitably at a 1.4x NC ROAS average",
  },
  {
    value: "10,000+",
    label: "Creatives Produced",
    description: "Weekly sprints across Meta, TV, and Google",
  },
  {
    value: "4+",
    label: "Years in Meta Disruptors",
    description: "Top-tier access to Meta\u2019s support and beta features",
  },
];

export default function Birddogs() {
  return (
    <main>
      <Hero logo={logos.birddogs} brand="birddogs">
        $0 to $50M<br />
        in 5 years
      </Hero>
      <ContextStrip details={details} />
      <Challenge>
        <p>
          birddogs had a clear thesis. Activewear had split into two dead
          ends: stuffy brands that took themselves too seriously, and brands
          that were funny but didn&apos;t prioritize a quality product. We set out to
          be both the brand men actually wanted to hear from, and the best
          shorts they&apos;d ever worn.
        </p>
        <p>
          But we had no outside funding, no agency, and no proven playbook for
          scaling a men&apos;s DTC brand past the first million.
        </p>
        <p>
          The founding team needed to build a creative engine that could produce, test, and
          scale ad concepts fast enough to sustain profitable growth on Meta. We did that, and
          expanded into TV, YouTube, and AppLovin without losing the direct response DNA that built the
          business.
        </p>
      </Challenge>
      <BrandShowcase>
        <p className="casestudy-brand-body">
          We built a creative identity rooted in humor, irreverence, and scroll-stopping
          visuals. Our assets were engineered to entertain first AND convert.
          Every piece of content was designed to feel native to the feed while driving
          measurable performance.
        </p>
        <div className="casestudy-brand-grid">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="casestudy-brand-image-wrapper">
              <img
                src={`/birddogs_case_study_brand_${n}.jpg`}
                alt={`birddogs branded creative ${n}`}
                className="casestudy-brand-image"
              />
            </div>
          ))}
        </div>
        <div className="casestudy-brand-video-grid">
          {videoIds.map((id, i) => (
            <div key={id} className="casestudy-brand-video-wrapper">
              <YouTubeVideo id={id} title={`birddogs hero ad ${i + 1}`} />
            </div>
          ))}
        </div>
      </BrandShowcase>
      <Approach steps={steps} />
      <Results stats={stats} />
      <Testimonial
        image="/paid_creative_testimonial_1.jpg"
        name="Peter Baldwin"
        role="Founder &amp; CEO"
        company="birddogs"
      >
        &ldquo;Madison, Sam and myself built birddogs from the ground up. Sam&apos;s
        creative instinct, direction and production combined with Madison&apos;s
        growth marketing leadership were the magic behind building a massive
        brand totally bootstrapped with zero resources. You won&apos;t find a
        better team to advise and scale a brand online than these two.&rdquo;
      </Testimonial>
      <Contact />
    </main>
  );
}
