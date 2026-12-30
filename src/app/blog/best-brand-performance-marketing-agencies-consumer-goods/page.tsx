import type { Metadata } from "next";
import Image from "next/image";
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
  media: string;
  clients: string;
  /** Entry body */
  what: React.ReactNode;
  proof: React.ReactNode;
  lookElsewhere: string;
};

// Facts come from each agency's own website unless a link says otherwise.
const agencies: Agency[] = [
  {
    id: "paid-creative",
    name: "Paid Creative (that’s us)",
    site: "/about",
    bestFor: "Lifestyle brands with large paid budgets",
    media: "Yes",
    clients: "BlueChew, The Perfect Jean, Poncho",
    what: (
      <>
        We do creative strategy, ad production, and media buying. Before this, we
        were the client: we helped build <Link href="/birddogs">birddogs</Link>{" "}
        from $0 to $50M in annual revenue in five years, bootstrapped and without
        an agency.
      </>
    ),
    proof: (
      <>
        At birddogs we managed $58M+ in ad spend, made more than 10,000 ads, and
        took the same direct response discipline to primetime TV. For{" "}
        <Link href="/bluechew">BlueChew</Link>, we delivered 15 finished comedy
        ads in the first month, and three became top 10 conversion drivers in the
        account.
      </>
    ),
    lookElsewhere:
      "you’re early stage, or you want one agency to run email, SEO, and Amazon too. We take a limited number of clients and we’re not a full-service shop.",
  },
  {
    id: "raindrop",
    name: "Raindrop",
    site: "https://raindrop.agency/",
    bestFor: "Launching a brand with one big idea",
    media: "Not listed",
    clients: "Dr. Squatch, Native, Grüns",
    what: "An independent San Diego agency that handles brand design, campaigns, video, and websites. It can build the identity and the ads that launch it.",
    proof: (
      <>
        Raindrop says Dr. Squatch was doing about $3 million a year when they
        started and that the work led to{" "}
        <a href="https://raindrop.agency/dr-squatch/">
          hundreds of millions in sales
        </a>
        .
      </>
    ),
    lookElsewhere:
      "your main gap is weekly ad volume or day-to-day media buying rather than a defining campaign.",
  },
  {
    id: "harmon-brothers",
    name: "Harmon Brothers",
    site: "https://www.harmonbrothers.com/",
    bestFor: "Products that take some explaining",
    media: "Not listed",
    clients: "Squatty Potty, Purple, Lume",
    what: "A Provo, Utah studio that says it makes “ads that brand and sell.” Its best-known work turns awkward or complicated products into simple stories.",
    proof: (
      <>
        The agency says its ads have driven over $1 billion in sales. For Sash
        Bag, it reports an{" "}
        <a href="https://harmonbrothers.com/sash-bag-case-study/">
          18% lower cost per acquisition
        </a>
        .
      </>
    ),
    lookElsewhere:
      "your brand is understated, or you already have a hero ad and need dozens of new concepts each month.",
  },
  {
    id: "quirk-creative",
    name: "Quirk Creative",
    site: "https://findyourquirk.com/",
    bestFor: "DTC brands moving into TV and streaming",
    media: "Not listed",
    clients: "Ruggable, Blueland, Blue Apron",
    what: "A woman-owned agency in New York and Paris. Directors, strategists, creatives, and editors sit in-house, and it tests creative ideas as well as producing them.",
    proof: (
      <>
        Its brief for Serenity Kids is a good example of doing both: grow
        household awareness{" "}
        <a href="https://findyourquirk.com/work/serenity-power-to-the-littles">
          while driving short-term sales
        </a>
        . Another client, Basic Research, credits a Quirk campaign with 228% more
        site sessions per spot.
      </>
    ),
    lookElsewhere: "you want the same partner to run your media accounts.",
  },
  {
    id: "mischief",
    name: "Mischief",
    site: "https://mischiefusa.com/work",
    bestFor: "Getting people to talk about your brand",
    media: "Through a sister agency",
    clients: "eos, Coors Light, Goldfish",
    what: "A Brooklyn creative agency known for ideas that earn press as well as paid views. This is the most brand-led pick on the list.",
    proof: (
      <>
        Adweek named it 2025 U.S. Agency of the Year. It{" "}
        <a href="https://www.adweek.com/agencies/mischief-no-fixed-address-adweek-2025-us-agency-of-the-year/">
          reported
        </a>{" "}
        that Mischief’s JCPenney work lifted consideration 16.4% and store
        traffic 3%, and that a Coors Light campaign sold 1.8 million cases.
      </>
    ),
    lookElsewhere: "you need a steady flow of Meta and TikTok ads to test.",
  },
  {
    id: "marketing-architects",
    name: "Marketing Architects",
    site: "https://www.marketingarchitects.com/",
    bestFor: "Adding TV once digital starts to flatten",
    media: "Yes, TV and streaming",
    clients: "Joybird, Sur La Table, gorjana",
    what: "A Minneapolis agency that does TV strategy, creative, buying, and measurement. Clients pay for media, with the other work included.",
    proof: (
      <>
        Furniture brand Joybird’s first national TV campaign brought{" "}
        <a href="https://www.marketingarchitects.com/case-studies/tv-spots/joybird">
          16,000+ orders and a 7–10x return on ad spend
        </a>{" "}
        in year one, according to the agency.
      </>
    ),
    lookElsewhere:
      "you need social ads, or you can’t commit a TV-sized budget. It says client media costs start around $200,000.",
  },
  {
    id: "ready-set",
    name: "Ready Set",
    site: "https://www.readyset.co",
    bestFor: "Testing a high volume of social ads",
    media: "Yes",
    clients: "Allbirds, AG1, Birdies",
    what: "A performance creative agency that runs strategy, production, and media in one workflow, from UGC to broadcast. It’s the most performance-led pick here.",
    proof: (
      <>
        Footwear brand Birdies finished{" "}
        <a href="https://www.readyset.co/birdies-case-study">
          57% over its revenue plan
        </a>{" "}
        in peak season while sticking to strict brand guidelines, according to
        the agency.
      </>
    ),
    lookElsewhere:
      "you need a brand platform first, or you spend less than about $250K a month. That’s who Ready Set says it’s built for.",
  },
  {
    id: "zambezi",
    name: "Zambezi",
    site: "https://www.zmbz.com/work",
    bestFor: "Food, sports, and outdoor brands that want one team",
    media: "Yes",
    clients: "Liquid I.V., Traeger, TaylorMade",
    what: "A Los Angeles-area agency with creative, production, and media buying under one roof. That setup makes it easier to plan brand and sales work together.",
    proof:
      "The client list is a strong match for consumer goods, and also includes Quest Nutrition and The Honest Company. We didn’t find sales results on its site, so ask for them.",
    lookElsewhere: "you want to see published numbers before you take a call.",
  },
  {
    id: "wpromote",
    name: "Wpromote and Giant Spoon",
    site: "https://www.wpromote.com/",
    bestFor: "Larger brands combining several agencies into one",
    media: "Yes",
    clients: "Athletic Brewing, Spindrift, Vuori",
    what: "Wpromote is a performance media agency. In late 2025 it acquired Giant Spoon, a brand creative shop, to offer both under one company.",
    proof: (
      <>
        Its{" "}
        <a href="https://www.wpromote.com/case-studies/petivity/">
          case study for Petivity
        </a>
        , a pet care brand, measures both sides of the work: a Meta brand lift
        study and return on ad spend.
      </>
    ),
    lookElsewhere:
      "you’re a smaller brand, or you want a team that has worked together for years. This pairing is still new.",
  },
  {
    id: "vaynermedia",
    name: "VaynerMedia",
    site: "https://www.vaynermedia.com/",
    bestFor: "Global consumer goods companies",
    media: "Yes",
    clients: "PepsiCo, Mondelez, Diageo",
    what: "A global, social-first agency with offices across North America, Europe, and Asia-Pacific. It covers creative, media, influencer, and commerce.",
    proof: (
      <>
        For Mug Root Beer, it reports{" "}
        <a href="https://vaynermedia.com/case_study/mug-root-beer-case-study-reviving-an-icon/">
          more than 1 billion social impressions
        </a>{" "}
        in the first quarter and says the work contributed to double-digit sales
        growth against its main competitor.
      </>
    ),
    lookElsewhere:
      "you’re a founder-led brand that wants senior people on the account every day. Ask who your actual team would be.",
  },
];

const faqs = [
  {
    q: "What is the best agency for both brand and performance marketing?",
    a: "It depends on your size and what’s holding you back. For lifestyle brands with large paid budgets, we’d put ourselves forward. For a brand launch, start with Raindrop. For a product that takes some explaining, try Harmon Brothers. For TV, look at Marketing Architects or Quirk Creative. For global consumer goods companies, look at VaynerMedia.",
  },
  {
    q: "What’s the difference between brand and performance marketing?",
    a: "Brand marketing makes people remember and prefer you before they’re ready to buy. Performance marketing gets people to act now, and is judged on measurable results like cost per acquisition. One ad can help with both, but you should know which job comes first.",
  },
  {
    q: "How much of my budget should go to brand?",
    a: "There’s no proven number. As a starting point, we’d put 20% to 35% toward brand at a young DTC company, 30% to 50% once you’re past about $50M in revenue, and 50% to 60% at a large, established consumer goods company. Then run your own tests and adjust.",
  },
  {
    q: "How much does an agency like this cost?",
    a: "Few agencies publish prices. Two on this list give a guide: Ready Set says creative partnerships start at $15,000 a month, and Marketing Architects says client media costs run from $200,000 to several million dollars. Ask every agency to separate its fee, production costs, and ad spend so you can compare quotes fairly.",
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
            choice. We also mention two media buying partners who may pay us a
            referral fee. They’re listed separately and labeled.
          </aside>

          <p>
            Most consumer brands end up with two kinds of agency. One makes
            beautiful work and can’t tell you what it sold. The other can tell
            you what every ad sold, but the ads could belong to anyone.
          </p>
          <p>
            This guide covers ten agencies that work on both, plus what the
            research says about how to balance the two. We’ve seen this from both
            sides: we built a consumer brand ourselves before we started an
            agency.
          </p>

          <h2 id="short-answer">The short answer</h2>
          <ul>
            <li>
              <strong>Lifestyle brands with large paid budgets:</strong> Paid
              Creative
            </li>
            <li>
              <strong>A brand launch:</strong> Raindrop
            </li>
            <li>
              <strong>Products that take some explaining:</strong> Harmon
              Brothers
            </li>
            <li>
              <strong>TV and streaming:</strong> Quirk Creative or Marketing
              Architects
            </li>
            <li>
              <strong>Getting talked about:</strong> Mischief
            </li>
            <li>
              <strong>High-volume social testing:</strong> Ready Set
            </li>
            <li>
              <strong>One team for everything:</strong> Zambezi, Wpromote and
              Giant Spoon, or VaynerMedia for global companies
            </li>
          </ul>

          <h2 id="why-both">Why consumer goods brands need both</h2>
          <p>
            Consumer goods are easy to copy. Someone can match your fabric, your
            formula, or your price. It’s much harder to match being the brand
            people think of first. But brand spend can be wasted too. Here’s what
            the evidence says on each side.
          </p>

          <h3>Performance alone can fool you</h3>
          <ul>
            <li>
              <strong>Reported returns can be wrong.</strong> eBay’s standard
              analysis said its paid search ads returned over 1,400%. When
              researchers ran a controlled experiment,{" "}
              <a href="https://faculty.haas.berkeley.edu/stadelis/BNT_ECMA_rev.pdf">
                the real return was -63%
              </a>
              . Many of those shoppers were coming anyway.
            </li>
            <li>
              <strong>Adidas learned this the hard way.</strong> Its global media
              director said the company was putting{" "}
              <a href="https://www.adpulp.com/media-expert-simon-peel-helps-get-adidas-on-the-right-page">
                77% of its budget into performance
              </a>{" "}
              and 23% into brand, even though brand advertising was driving most
              of its sales.
            </li>
            <li>
              <strong>Mixing the two tends to pay off.</strong> WARC found that
              brands get{" "}
              <a href="https://www.thecurrent.com/opinion-david-tiltman-marketing-equation-revenue-warc">
                25% to 100% more revenue return
              </a>{" "}
              from a combined approach than a performance-led one. WARC’s research
              partners sell marketing services, so read it with that in mind.
            </li>
          </ul>

          <h3>But brand spend isn’t automatically good</h3>
          <ul>
            <li>
              <strong>Big brands often overspend.</strong> A peer-reviewed study of
              TV ads for 288 consumer goods brands found that{" "}
              <a href="https://www.gwern.net/doc/economics/advertising/2021-shapiro.pdf">
                more than 80% were losing money on their last dollars of spend
              </a>
              .
            </li>
            <li>
              <strong>Ads that don’t sell now rarely sell later.</strong> In 55
              year-long TV tests, ads that lifted sales in year one had roughly
              double that impact once the next two years were counted. Ads that
              did nothing in year one{" "}
              <a href="https://ideas.repec.org/a/inm/ormksc/v14y1995i3_supplementpg133-g140.html">
                did nothing after that either
              </a>
              . “It’s building the brand” isn’t an excuse for an ad that isn’t
              working.
            </li>
          </ul>

          <h3>What lift tests show for DTC brands</h3>
          <p>
            Measurement company Haus published results from{" "}
            <a href="https://www.haus.io/blog/the-meta-report-lessons-from-640-haus-incrementality-experiments">
              640 Meta lift tests
            </a>
            . Compared with ads optimized for purchases, upper-funnel campaigns:
          </p>
          <ul>
            <li>
              Returned 46% less on the brand’s own site during the test, but only
              22% less once later sales were counted.
            </li>
            <li>
              Got more of their impact from new customers: 81%, compared with
              67%.
            </li>
            <li>
              Had a much bigger effect on sales elsewhere, such as Amazon and
              retail: a 138% lift on top of site sales, compared with 46%.
            </li>
          </ul>
          <p>
            So if you only sell on your own site, upper-funnel ads are harder to
            justify. If you’re also on Amazon or in stores, judging them on site
            sales alone will undersell them. One caution: these campaigns were
            tested on much smaller budgets.
          </p>

          <h3>So what’s the right split?</h3>
          <p>
            You’ll often hear 60% brand and 40% performance. That comes from Les
            Binet and Peter Field, who studied campaigns entered for advertising
            awards. It’s an average, and their own{" "}
            <a href="https://downloads.ctfassets.net/ptzdhtf6t0jg/7hlC0oHJIdCqATrkrKINKT/246b2755a78a7872b8e75389aab5203f/Effectiveness_In_Context.pdf">
              later research
            </a>{" "}
            shows how much it moves. For a brand new launch, the best split was
            closer to 35% brand and 65% performance. For online brands
            overall, it was 74% brand.
          </p>
          <p>
            The authors also say their sample leans toward campaigns that
            succeeded. Marketing professor Byron Sharp has called the 60/40 rule{" "}
            <a href="https://marketingscience.info/prof-byron-sharp-skewers-binet-tells-marketers-to-sack-agencies-preaching-share-of-voice">
              “terrible, very misleading.”
            </a> We think 60% is too much for most young brands. Here’s where we’d
            start:
          </p>
          <div
            className="blog-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Suggested starting split"
          >
            <table className="blog-table-small">
              <thead>
                <tr>
                  <th scope="col">Your stage</th>
                  <th scope="col">Brand</th>
                  <th scope="col">Performance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Young DTC brand</th>
                  <td>20–35%</td>
                  <td>65–80%</td>
                </tr>
                <tr>
                  <th scope="row">$50M+ in revenue</th>
                  <td>30–50%</td>
                  <td>50–70%</td>
                </tr>
                <tr>
                  <th scope="row">Large, established brand</th>
                  <td>50–60%</td>
                  <td>40–50%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            These ranges are our judgment, not a proven formula. Lean higher if
            you sell in retail or on Amazon, and lower if you only sell on your own
            site.
          </p>

          <p>
            Whatever split you choose, the ads matter more. A study of nearly 450
            consumer goods campaigns found that the creative itself drives{" "}
            <a href="https://www.circana.com/post/brand-loyalty-impact-on-sales">
              49% of the incremental sales from advertising
            </a>
            . The best ads do both jobs: entertaining enough to remember, and
            clear enough to buy from.
          </p>

          <h2 id="how-we-chose">How we chose</h2>
          <p>We looked for agencies that:</p>
          <ul>
            <li>Work with consumer goods brands you’d recognize.</li>
            <li>Make the ads, rather than only buying the media.</li>
            <li>Care about building the brand and driving sales.</li>
          </ul>
          <p>
            We left out strong media and Amazon agencies where creative is a
            side service. Unless we link to another source, results are each
            agency’s own claims, ours included, so ask for the detail behind any
            number that matters to you.
          </p>

          <h2 id="compare">The ten agencies compared</h2>
          <div className="blog-table-wrap" tabIndex={0} role="region" aria-label="Agency comparison">
            <table>
              <thead>
                <tr>
                  <th scope="col">Agency</th>
                  <th scope="col">Best for</th>
                  <th scope="col">Buys media?</th>
                  <th scope="col">Clients include</th>
                </tr>
              </thead>
              <tbody>
                {agencies.map((a) => (
                  <tr key={a.id}>
                    <th scope="row">
                      <a href={`#${a.id}`}>{a.name}</a>
                    </th>
                    <td>{a.bestFor}</td>
                    <td>{a.media}</td>
                    <td>{a.clients}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {agencies.map((a) => (
            <section key={a.id} id={a.id} className="blog-agency">
              <h3>{a.name}</h3>
              {a.id === "paid-creative" && (
                <Image
                  src="/paid-creative-logo.png"
                  alt="Paid Creative logo"
                  width={1001}
                  height={354}
                  sizes="220px"
                  className="blog-logo"
                />
              )}
              <p>
                <strong>Best for:</strong> {a.bestFor}
              </p>
              {a.id === "paid-creative" && (
                <figure className="blog-figure">
                  <Image
                    src="/birddogs_case_study_hero.jpg"
                    alt="birddogs ad: a man loaded with beach gear steps over a sunbather while his cooler drips on them"
                    width={1200}
                    height={800}
                    sizes="(max-width: 768px) 90vw, 720px"
                  />
                  <figcaption>
                    From our work building{" "}
                    <Link href="/birddogs">birddogs</Link>.
                  </figcaption>
                </figure>
              )}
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

          <h2 id="media-buying-partners">If you mainly need media buying</h2>
          <p>
            Sometimes the ads are fine and the ad account is the problem. These
            are two performance agencies we refer brands to.{" "}
            <strong>
              We have referral relationships with both and may earn a fee if you
              hire them,
            </strong>{" "}
            so we’ve kept them out of the ten above.
          </p>
          <ul>
            <li>
              <strong>
                <a href="https://sweatpantsagency.com/" rel="sponsored">
                  Sweat Pants Agency
                </a>
                :
              </strong>{" "}
              Runs Meta and Google ads, plus email and SMS, for DTC and
              subscription brands. It says it’s built for brands doing $3M to
              $100M+ and has managed more than $350M in ad spend.
            </li>
            <li>
              <strong>
                <a href="https://www.reachdigital.co/" rel="sponsored">
                  Reach Digital
                </a>
                :
              </strong>{" "}
              A New York team that buys media on Meta, Google, TikTok, and
              AppLovin, and runs TikTok Shop for brands. It says it makes more
              than 500 ads a month.
            </li>
          </ul>

          <h2 id="how-to-choose">How to choose the right one</h2>
          <p>
            Part of our work with{" "}
            <Link href="/the-perfect-jean">The Perfect Jean</Link> is helping them
            make creative decisions across the agencies they work with. It’s
            taught us what to look for in a partner.
          </p>

          <h3>Know your own numbers first</h3>
          <p>
            These are the first things we ask a brand. If an agency pitches you
            without asking them, it’s selling you a package, not a plan.
          </p>
          <ul>
            <li>
              <strong>Where is the business now?</strong> Your revenue, growth
              rate, and margin decide what you can afford to pay for a customer.
            </li>
            <li>
              <strong>What do you spend, and where?</strong> Break it down by
              channel, with the return you’re getting from each one.
            </li>
            <li>
              <strong>What do you need to change?</strong> “Better ads” is too
              vague. “Lower our cost to win a new customer while we grow spend”
              gives an agency something to hit.
            </li>
          </ul>

          <h3>Then ask every agency these</h3>
          <ol>
            <li>
              <strong>
                What have you done for a brand like ours, at our size?
              </strong>{" "}
              Ask for two or three examples with the starting point, the result,
              and how long it took. Logos on a website aren’t a track record.
            </li>
            <li>
              <strong>Can you show us the data?</strong> Ask to see spend, cost
              per new customer, and results over time for specific ads. If client
              details are private, they can hide the names. Be wary if all you
              get is views, or a ROAS with no spend next to it.
            </li>
            <li>
              <strong>What’s working right now, and why?</strong> An expert can
              show you ads that are winning this quarter and explain what makes
              people buy. Listen for specifics about customers, not a list of
              trends.
            </li>
            <li>
              <strong>What would you change in our account first?</strong> Give
              them your real numbers. A strong answer names a problem, a test,
              and what they expect to happen. If you’d hear the same answer at
              any other brand, keep looking.
            </li>
            <li>
              <strong>What failed, and what did you do next?</strong> Most ads
              don’t win. You want a team that spots it quickly and learns from
              it. Nobody who has spent real money has a perfect record.
            </li>
            <li>
              <strong>Can we talk to a current client and a past one?</strong>{" "}
              Ask both what got better, what didn’t, and whether they’d hire the
              agency again.
            </li>
            <li>
              <strong>Who does the work, and how will we judge it?</strong> Meet
              the people who’ll be on your account. Then agree in writing on how
              many ads you’ll get, which number matters most, and when you’ll
              review it.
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
              We work with a limited number of lifestyle brands. If that’s you,
              let’s talk. If it isn’t, we hope this list points you to the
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
