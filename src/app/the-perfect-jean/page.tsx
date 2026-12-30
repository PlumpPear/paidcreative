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
  VerticalVideo,
} from "@/components/CaseStudy";
import { logos } from "@/lib/logos";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/the-perfect-jean",
  "The Perfect Jean Creative Strategy Case Study | Paid Creative",
  "How Paid Creative leads creative strategy and reviews every ad from 5 to 7 agencies for The Perfect Jean, raising quality while helping lower CPAs.",
);

const videoIds = [
  "O9c--b_B-bA",
  "o-poUNctAIo",
  "cOY9OguSPcE",
];

const details = [
  { label: "Industry", value: "Men’s Apparel" },
  { label: "Main Platforms", value: "Meta, TV, YouTube, Website" },
  { label: "Timeline", value: "2025–Present" },
  {
    label: "Our Role",
    value: (
      <>
        Paid Ads Creative Director<br />Head of Creative Ops
      </>
    ),
  },
];

const steps = [
  {
    number: "01",
    title: "Start with Creative Strategy",
    description:
      "Getting better results from your advertising is a lot easier when you focus on what really moves the needle. What are our customers telling us about how they use our products, their pain points, barriers & motivators to purchase? What products drive the highest LTV, what offers increase conversion rate the most, what skus do we need to sell to best free up cash? Merging business and content strategy together is going to beat “let’s throw spaghetti against the wall and see what sticks” every time.",
  },
  {
    number: "02",
    title: "Getting The Details Right",
    description:
      "Reviewing hundreds of videos and static assets monthly is pain to be honest. But it is required to be successful. What is the hook, the timing of value props, editing style, captioning, who to cast, all these things add up to make ads appealing to customers and beat out other competitors in the auction.",
  },
  {
    number: "03",
    title: "Scale Volume",
    description:
      "Only with the right strategy and a thorough review process does it make sense to start scaling volume. Through offering creative strategy and content best practice leadership we were able to elevate agency partners & The Perfect Jean’s performance.",
  },
];

const stats = [
  {
    value: "3,000+",
    label: "Videos Reviewed",
    description: "We are in the weeds improving creative where it matters most",
  },
  {
    value: "24+",
    label: "Partner Agencies",
    description:
      "We’ve become a better agency by working with dozens on behalf of The Perfect Jean",
  },
  {
    value: "2k+",
    label: "Hours Saved",
    description:
      "Maybe most importantly, we freed the Co-Founders time back up to focus on other things",
  },
  {
    value: "10+",
    label: "Hero Ads",
    description: "Ads that spend more than $1M",
  },
];

export default function ThePerfectJean() {
  return (
    <main>
      <Hero logo={logos.perfectJean} brand="The Perfect Jean" className="casestudy-hero--tpj">
        Leading a<br />
        $30M content team.
      </Hero>
      <ContextStrip details={details} />
      <Challenge>
        <p>
          The Perfect Jean built a successful paid ads strategy leveraging
          multiple agencies. Creative diversity and content volume was at an
          all time high, but CAC was rising and creative quality felt
          &ldquo;off.&rdquo;
        </p>
        <p>
          Paid Creative was contracted for two things. Add our own ads into the
          content mix and act as a &ldquo;creative quartermaster&rdquo; to keep
          quality high across all agencies. Our most impactful improvements came
          from helping decide the creative strategy across 5-7 agencies at a
          time. Once we were focused on making the right content, improving the
          output was more straightforward.
        </p>
        <p>
          We review EVERY piece of content from EVERY agency and provide
          detailed comments to improve the quality of the creative. This spans
          static images, UGC briefs and videos, TV commercials, etc.
        </p>
        <p>
          Over time we helped hire and fire agencies. Working more with high
          performers, cutting laggards and finding new partners to test several
          times per quarter.
        </p>
      </Challenge>
      <BrandShowcase>
        <p className="casestudy-brand-body">
          With a slogan like, &ldquo;#F#%K YOUR KHAKIS&rdquo; you can tell that The
          Perfect Jean doesn&apos;t take themselves too seriously. But they do make
          an amazing product that men everywhere love. The mass demand for products
          like denim, khaki pants, t-shirts, shorts and hoodies combined with their
          everyday guy humorous brand allowed us to scale revenue and lower CPAs
          quickly with better creative. Here are examples of hero ads either
          produced entirely by Paid Creative or greatly assisted through creative
          strategy and revising the output.
        </p>
        <div className="casestudy-brand-grid casestudy-brand-grid--three">
          {videoIds.map((id, i) => (
            <VerticalVideo key={id} id={id} title={`The Perfect Jean hero ad ${i + 1}`} />
          ))}
        </div>
      </BrandShowcase>
      <Approach steps={steps} />
      <Results stats={stats} />
      <Testimonial
        image="/paid_creative_testimonial_3.jpeg"
        name="Ovadia Labaton"
        role="Co-Founder"
        company="The Perfect Jean"
      >
        &ldquo;So fun working with Sam and Madison from Paid Creative! They&apos;ve
        become a swiss army knife on our creative team. We needed a TV commercial,
        they shot one. We needed 500 product shots touched up? They handled it. We
        needed to push agencies on script and creator quality? They stepped in.
        Sorta like the friend who &ldquo;has a guy for it.&rdquo; They just get
        stuff done and WELL.&rdquo;
      </Testimonial>
      <Contact />
    </main>
  );
}
