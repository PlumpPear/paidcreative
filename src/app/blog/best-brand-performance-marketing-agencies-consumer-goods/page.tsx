import type { Metadata } from "next";
import Link from "next/link";
import { agenciesPost as post, formatDate, SITE_URL } from "../posts";

const url = `${SITE_URL}/blog/${post.slug}`;
const image = `${SITE_URL}/opengraph-image.png`;

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  authors: [{ name: post.author }],
  alternates: { canonical: url },
  openGraph: {
    type: "article",
    title: post.title,
    description: post.description,
    url,
    siteName: "Paid Creative",
    publishedTime: post.published,
    modifiedTime: post.updated,
    authors: [post.author],
    images: [{ url: image, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: post.title,
    description: post.description,
    images: [image],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.description,
  image,
  datePublished: post.published,
  dateModified: post.updated,
  mainEntityOfPage: url,
  author: {
    "@type": "Person",
    name: post.author,
    jobTitle: "Co-Founder, Paid Creative",
    url: `${SITE_URL}/about`,
  },
  publisher: {
    "@type": "Organization",
    name: "Paid Creative",
    url: SITE_URL,
    logo: `${SITE_URL}/paid-creative-pigeon-logo.png`,
  },
};

type Agency = {
  id: string;
  name: string;
  site: string;
  /** Table cells */
  bestFor: string;
  published: string;
  /** Entry body */
  what: React.ReactNode;
  proof: React.ReactNode;
  lookElsewhere: string;
};

// Every fact below comes from the agency's own website, checked December 2026.
const agencies: Agency[] = [
  {
    id: "paid-creative",
    name: "Paid Creative (that’s us)",
    site: "/about",
    bestFor: "Men’s lifestyle brands with large paid budgets",
    published: "Brands spending $20M+ a year on paid ads",
    what: (
      <>
        We do creative strategy, ad production, and media buying for men’s
        lifestyle brands. Before this, we were the client: we helped build{" "}
        <Link href="/birddogs">birddogs</Link> from $0 to $50M in annual revenue
        in five years, bootstrapped and without an agency.
      </>
    ),
    proof: (
      <>
        At birddogs we managed $58M+ in ad spend, made more than 10,000 ads, and
        took the same direct response discipline to primetime TV. For{" "}
        <Link href="/bluechew">BlueChew</Link>, we delivered 15 finished comedy
        ads in the first month, and three became top 10 conversion drivers in the
        account. For <Link href="/the-perfect-jean">The Perfect Jean</Link>, we
        run creative quality across a roster that has included 24+ agencies.
      </>
    ),
    lookElsewhere:
      "you don’t sell to men, you’re early stage, or you want one agency to run email, SEO, and Amazon too. We take a limited number of clients and we’re not a full-service shop.",
  },
  {
    id: "raindrop",
    name: "Raindrop",
    site: "https://raindrop.agency/",
    bestFor: "A big campaign idea for DTC and retail",
    published: "None published",
    what: "An independent agency in San Diego that covers brand development, design, strategy, video, and websites for DTC, retail, and tech companies.",
    proof: (
      <>
        Best known for Dr. Squatch. Raindrop says the brand was doing about $3
        million a year when they started and that the work led to{" "}
        <a href="https://raindrop.agency/dr-squatch/">
          hundreds of millions in sales
        </a>
        . It also lists Native and Grüns as clients.
      </>
    ),
    lookElsewhere:
      "your main gap is weekly ad volume or day-to-day media buying rather than a defining campaign.",
  },
  {
    id: "harmon-brothers",
    name: "Harmon Brothers",
    site: "https://www.harmonbrothers.com/",
    bestFor: "One long-form hero ad that explains the product",
    published: "None published",
    what: "A Provo, Utah studio that says it makes “ads that brand and sell.” If your product needs a demo and a laugh before people get it, this is the style you’re picturing.",
    proof:
      "Its client list includes Squatty Potty, Purple, Lume, Poop-Pourri, and Camp Chef. The agency says its ads have driven over $1 billion in sales.",
    lookElsewhere:
      "you already have a hero ad that works and need dozens of new concepts each month to support it.",
  },
  {
    id: "quirk-creative",
    name: "Quirk Creative",
    site: "https://findyourquirk.com/",
    bestFor: "Video and TV commercials made in-house",
    published: "None published",
    what: "A woman-owned agency in New York and Paris. Directors, strategists, creatives, and editors sit in-house, and it offers creative validation as well as production.",
    proof:
      "Named clients and projects include Blue Apron, Lume, Lovevery, Ruggable, and Blueland. One client, Basic Research, credits a Quirk campaign with a 228% increase in sessions per spot.",
    lookElsewhere:
      "you want one partner to own your media accounts. Media buying isn’t among the services on its homepage.",
  },
  {
    id: "chamber-media",
    name: "Chamber Media",
    site: "https://chamber.media/",
    bestFor: "Growing ecommerce brands that want creative and media together",
    published: "About $5K–10K a month minimum",
    what: "A Lehi, Utah agency that puts performance creative, production, growth strategy, and ad buying under one roof. It says it’s set up for 7 to 9 figure ecommerce brands.",
    proof:
      "It reports $1B+ in tracked client revenue and 300,000+ ads produced, and names MRCOOL, Tuft & Needle, and Fabletics as clients. It’s also the only agency here that publishes a starting price.",
    lookElsewhere:
      "you need deep retail media or shopper marketing support. Its pitch is built around ecommerce.",
  },
  {
    id: "vaynermedia",
    name: "VaynerMedia",
    site: "https://www.vaynermedia.com/",
    bestFor: "Global consumer goods companies",
    published: "None published",
    what: "A global agency with offices across North America, Europe, and Asia-Pacific. Services span creative, media, strategy, PR, commerce, influencer, and analytics.",
    proof:
      "Its homepage shows a long list of household names, including PepsiCo, Mondelez, Diageo, Duracell, and Anheuser-Busch. It doesn’t show client sales results there, so ask for them.",
    lookElsewhere:
      "you’re a founder-led brand that wants senior people working on the account every day. Ask who your actual team would be.",
  },
  {
    id: "tinuiti",
    name: "Tinuiti",
    site: "https://tinuiti.com/",
    bestFor: "Media across Amazon, retail media, and streaming",
    published: "None published",
    what: "An independent, full-funnel media agency covering Amazon, retail media, TV, social, search, and creative. It reports 1,000+ employees and $4B in digital media under management.",
    proof:
      "Consumer goods clients include poppi, Liquid I.V., OLLY, CHOMPS, and e.l.f. Cosmetics. It reports 91% total sales growth for poppi.",
    lookElsewhere:
      "creative is your bottleneck. Tinuiti makes ads, but it describes itself as a media agency first.",
  },
  {
    id: "power-digital",
    name: "Power Digital",
    site: "https://powerdigitalmarketing.com/divisions/cpg/",
    bestFor: "CPG brands that want one team for every channel",
    published: "None published",
    what: "A privately held growth agency with a dedicated CPG division. Services include paid media, Amazon, SEO, email and SMS, creative, and marketing mix modeling.",
    proof:
      "It says 300+ consumer brands trust it, and shows Hershey, Colgate, Liquid Death, Graza, and The Honest Company on its CPG page.",
    lookElsewhere:
      "you only need one thing done extremely well. A specialist will usually be a cleaner fit.",
  },
  {
    id: "darkroom",
    name: "Darkroom",
    site: "https://www.darkroomagency.com/",
    bestFor: "Brands selling on their own site, Amazon, and in retail",
    published: "Typically $10M–$500M in revenue",
    what: "A growth agency with a 150+ person team across paid media, performance creative, retention, Amazon, and web development.",
    proof:
      "It reports 290% Amazon net revenue growth for Laundry Sauce and 123% Amazon growth for Everlane. Olipop and Crate & Barrel are also clients.",
    lookElsewhere:
      "you sell in one channel or do less than about $5M a year. Darkroom says so itself, which we respect.",
  },
];

const faqs = [
  {
    q: "What is the best agency for both brand and performance marketing?",
    a: "It depends on your size and your bottleneck. For men’s lifestyle brands with large paid budgets, we’d put ourselves forward. For a big campaign idea, start with Raindrop or Harmon Brothers. For global consumer goods companies, look at VaynerMedia. For retail media and Amazon, look at Tinuiti or Power Digital.",
  },
  {
    q: "What’s the difference between brand and performance marketing?",
    a: "Brand marketing makes people remember and prefer you before they’re ready to buy. Performance marketing gets people to act now, and is judged on measurable results like cost per acquisition. The same ad can help with both, but you should know which job comes first.",
  },
  {
    q: "How should a consumer goods brand split its budget between brand and performance?",
    a: "Binet and Field’s research points to about 60% brand and 40% sales activation. Treat it as a reference point, since the right split changes with your category and stage. A young DTC brand will usually lean more on performance at first.",
  },
  {
    q: "How much does an agency like this cost?",
    a: "Most don’t publish prices. Of the nine here, only Chamber Media gives a starting figure, at around $5K to $10K a month. Ask every agency to separate its fee, production costs, and ad spend so you can compare quotes fairly.",
  },
  {
    q: "Should I hire one agency or several?",
    a: "Start with one if you don’t have someone in-house to manage creative. Several can work well at scale, but only when one person owns the strategy and reviews everything. Without that, you pay for more ads and get more of the same ad.",
  },
];

function ExternalOrInternal({ agency }: { agency: Agency }) {
  return agency.site.startsWith("/") ? (
    <Link href={agency.site}>About us</Link>
  ) : (
    <a href={agency.site}>Visit site</a>
  );
}

export default function AgenciesPost() {
  return (
    <main className="blog">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="blog-content">
        <header className="blog-header">
          <h1 className="blog-title">{post.title}</h1>
          <p className="blog-meta">
            By <Link href="/about">{post.author}</Link>, Co-Founder of Paid
            Creative. Updated{" "}
            <time dateTime={post.updated}>{formatDate(post.updated)}</time>
          </p>
        </header>

        <div className="blog-body">
          <aside className="blog-note">
            <strong>We’re on this list.</strong> Paid Creative wrote this guide,
            so it isn’t an independent review. The list isn’t ranked, nobody
            paid to be included, and we say when another agency is the better
            choice.
          </aside>

          <p>
            Most consumer brands end up with two kinds of agency. One makes
            beautiful work and can’t tell you what it sold. The other can tell
            you what every ad sold, but the ads could belong to anyone.
          </p>
          <p>
            This guide covers nine agencies that aim to do both. We’ve been on
            each side of the table: we built a consumer brand ourselves, and we
            now oversee a roster of outside agencies for a client.
          </p>

          <h2 id="short-answer">The short answer</h2>
          <ul>
            <li>
              <strong>Men’s lifestyle brands with large paid budgets:</strong>{" "}
              Paid Creative
            </li>
            <li>
              <strong>One big campaign or hero ad:</strong> Raindrop, Harmon
              Brothers, or Quirk Creative
            </li>
            <li>
              <strong>Growing ecommerce brands:</strong> Chamber Media or
              Darkroom
            </li>
            <li>
              <strong>Amazon, retail media, and many channels:</strong> Tinuiti
              or Power Digital
            </li>
            <li>
              <strong>Global consumer goods companies:</strong> VaynerMedia
            </li>
          </ul>

          <h2 id="why-both">Why consumer goods brands need both</h2>
          <p>
            Consumer goods are easy to copy. Someone can match your fabric, your
            formula, or your price. It’s much harder to match being the brand
            people think of first. The research backs this up:
          </p>
          <ul>
            <li>
              <strong>Creative does the most work.</strong> A study of nearly 450
              consumer packaged goods campaigns found that creative drives{" "}
              <a href="https://www.circana.com/post/brand-loyalty-impact-on-sales">
                49% of the incremental sales from advertising
              </a>
              . Brand factors, such as loyalty and market share, drive another
              21%.
            </li>
            <li>
              <strong>Mixing beats performance alone.</strong> WARC reports that
              moving from a performance-focused approach to a balanced one can
              lift revenue ROI from advertising{" "}
              <a href="https://www.warc.com/content/article/the-multiplier-effect-a-cmos-guide-to-brand-building-in-the-performance-era/en-gb/158613">
                by 25% to 100%
              </a>
              .
            </li>
            <li>
              <strong>Brand deserves a real budget.</strong> Les Binet and Peter
              Field’s analysis of 996 campaigns suggests an ideal split of{" "}
              <a href="https://www.alexmurrell.co.uk/summaries/les-binet-and-peter-field-the-long-and-the-short-of-it">
                around 60% brand building and 40% sales activation
              </a>
              .
            </li>
          </ul>
          <p>
            There’s a fair counterargument. Binet himself has warned against{" "}
            <a href="https://www.marketingweek.com/les-binet-brand-performance/">
              pushing brand and performance at the same time
            </a>
            . Our experience is that one ad can do both, if it’s entertaining
            enough to remember and clear enough to buy from. But it’s hard, and
            most ads that try end up doing neither. That’s why the agency you
            pick matters.
          </p>

          <h2 id="how-we-chose">How we chose</h2>
          <p>
            We started with agencies known for consumer and DTC work, then read each one’s own website in December 2026. To be
            included, an agency needed to:
          </p>
          <ul>
            <li>Name real consumer goods clients.</li>
            <li>
              Offer creative as a core service, not only media buying.
            </li>
            <li>Offer to help with both building the brand and driving sales.</li>
          </ul>
          <p>
            Results below are the agencies’ own claims, ours included. We haven’t
            audited them. Ask for the detail behind any number that matters to
            your decision.
          </p>

          <h2 id="compare">The nine agencies compared</h2>
          <div className="blog-table-wrap" tabIndex={0} role="region" aria-label="Agency comparison">
            <table>
              <thead>
                <tr>
                  <th scope="col">Agency</th>
                  <th scope="col">Best for</th>
                  <th scope="col">Published budget or size</th>
                </tr>
              </thead>
              <tbody>
                {agencies.map((a) => (
                  <tr key={a.id}>
                    <th scope="row">
                      <a href={`#${a.id}`}>{a.name}</a>
                    </th>
                    <td>{a.bestFor}</td>
                    <td>{a.published}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {agencies.map((a) => (
            <section key={a.id} id={a.id} className="blog-agency">
              <h3>{a.name}</h3>
              <p>
                <strong>Best for:</strong> {a.bestFor}
              </p>
              <p>{a.what}</p>
              <p>{a.proof}</p>
              <p>
                <strong>Look elsewhere if</strong> {a.lookElsewhere}
              </p>
              <p>
                <ExternalOrInternal agency={a} />
              </p>
            </section>
          ))}

          <h2 id="how-to-choose">How to choose the right one</h2>
          <p>
            We’ve reviewed more than 3,000 videos from other agencies on behalf
            of The Perfect Jean. These are the questions we’d ask before signing.
          </p>
          <ol>
            <li>
              <strong>What’s actually broken?</strong> If your ads are tired, you
              need creative. If good ads aren’t getting spend, you need media
              help. Hire for the problem you have.
            </li>
            <li>
              <strong>Can I see ads that spent real money?</strong> Ask for the
              ads that took the most spend, not the ones that won awards. Then
              ask how long they lasted.
            </li>
            <li>
              <strong>Would I know whose ad this is with the logo covered?</strong>{" "}
              This is the quickest test of brand work. If the ad could sell a
              competitor’s product, it isn’t building your brand.
            </li>
            <li>
              <strong>Who will work on my account?</strong> Meet them before you
              sign. The people in the pitch are often not the people making the
              ads.
            </li>
            <li>
              <strong>How will we judge new customers?</strong> Agree on one or
              two numbers up front, such as new customer ROAS or CAC. Blended
              results can hide ads that only reach people who already know you.
            </li>
            <li>
              <strong>What have you turned off?</strong> A good partner can
              explain its losing ads as clearly as its winners.
            </li>
          </ol>

          <h2 id="faq">Common questions</h2>
          {faqs.map((f) => (
            <section key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </section>
          ))}

          <div className="blog-cta">
            <h2>Think we might be a fit?</h2>
            <p>
              We work with a limited number of men’s lifestyle brands. If that’s
              you, let’s talk. If it isn’t, we hope this list points you to the
              right team.
            </p>
            <a
              href="https://calendar.app.google/rrGjcCYtfnHjAqvz7"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              Schedule Strategy Session
            </a>
          </div>
        </div>
      </article>
    </main>
  );
}
