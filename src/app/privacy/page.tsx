import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/privacy",
  "Privacy Policy | Paid Creative",
  "What information the Paid Creative website collects, who handles it, and how to reach us about it.",
);

const CONTACT_EMAIL = "privacy@paidcreative.com";

export default function PrivacyPolicy() {
  return (
    <main className="blog">
      <div className="blog-content">
        <header className="blog-header">
          <h1 className="blog-title">Privacy Policy</h1>
          <p className="blog-meta">
            Last updated <time dateTime="2026-12-30">December 30, 2026</time>
          </p>
        </header>

        <div className="blog-body">
          <p>
            This policy explains what information Paid Creative LLC
            (&ldquo;Paid Creative,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;)
            collects through paidcreative.com, and what we do with it. It
            doesn&rsquo;t cover the client work we do under separate contracts.
          </p>

          <h2>The short version</h2>
          <ul>
            <li>You can read this site without telling us who you are.</li>
            <li>
              We measure visits with Vercel and Google Analytics. Google
              Analytics uses cookies for most visitors.
            </li>
            <li>
              We learn who you are only if you book a call or email us.
            </li>
            <li>We don&rsquo;t sell your personal information.</li>
          </ul>

          <h2>What we collect</h2>
          <h3>When you visit</h3>
          <p>
            We use Vercel Web Analytics and Google Analytics to see how the site
            is used. They record the pages you view, the site that sent you, your
            approximate location, and your device type, browser, and operating
            system. Google Analytics also records actions such as scrolling and
            clicking a link to book a call.
          </p>
          <p>
            Vercel&rsquo;s tool doesn&rsquo;t use cookies. Google Analytics sets
            cookies that tell visits apart and can last up to two years. If you
            visit from the European Economic Area, the United Kingdom, or
            Switzerland, we turn those cookies off, and Google receives only
            limited, cookieless data. We&rsquo;ve turned off Google
            Analytics&rsquo; advertising features.
          </p>
          <p>
            Like any website, ours also receives your IP address when your
            browser loads a page. Our host, Vercel, uses it to deliver the site
            and keep it secure.
          </p>
          <h3>When you book a call or email us</h3>
          <p>
            Our booking links open Google Calendar. If you book, we receive the
            details you enter, such as your name, email address, and anything
            you tell us about your business. If you email us, we receive your
            address and your message.
          </p>

          <h2>How we use it</h2>
          <ul>
            <li>To run, secure, and improve the site</li>
            <li>To schedule calls and reply to you</li>
            <li>To discuss and provide our services</li>
            <li>To meet our legal obligations</li>
          </ul>

          <h2>Videos and other outside services</h2>
          <p>
            Our pages use services run by Google. When a page loads one, Google
            receives your IP address and basic browser details:
          </p>
          <ul>
            <li>
              <strong>Google Analytics:</strong> every page uses it to measure
              visits. See{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
              >
                how Google uses information from sites like ours
              </a>
              .
            </li>
            <li>
              <strong>YouTube:</strong> our case study pages include YouTube
              videos. YouTube can set cookies when those pages load, even if you
              don&rsquo;t press play.
            </li>
            <li>
              <strong>Google Fonts:</strong> every page loads its fonts from
              Google.
            </li>
            <li>
              <strong>Google Calendar:</strong> the booking page is
              Google&rsquo;s, and it sets its own cookies.
            </li>
          </ul>
          <p>
            Their use of your information is covered by the{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Privacy Policy
            </a>
            . Vercel&rsquo;s is covered by the{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vercel Privacy Policy
            </a>
            . Other sites we link to have their own policies too.
          </p>

          <h2>Who we share it with</h2>
          <p>
            We share information with the companies that help us run the site and
            our business, such as Vercel and Google. We may also share it if the
            law requires it, to protect our rights or someone&rsquo;s safety, or
            as part of a sale or merger of our business. We don&rsquo;t sell
            it, and we don&rsquo;t share it for targeted advertising.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep emails and booking details for as long as we need them to
            talk with you, work with you, or meet our legal obligations. You can
            ask us to delete them sooner.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us what personal information we have about you, or ask us
            to correct or delete it. Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We may need
            to confirm it&rsquo;s you first. Depending on where you live, the law
            may give you other rights, including the right to complain to your
            local privacy regulator.
          </p>
          <p>
            You can block or delete cookies in your browser settings, or opt out
            of Google Analytics with{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google&rsquo;s browser add-on
            </a>
            . We
            don&rsquo;t track you across other sites, so our site works the same
            whether or not your browser sends a &ldquo;Do Not Track&rdquo;
            signal.
          </p>

          <h2>Where your information is handled</h2>
          <p>
            We&rsquo;re based in the United States, and your information may be
            processed there or wherever our service providers operate. We take
            reasonable steps to protect it, but no website or email is completely
            secure.
          </p>

          <h2>Children</h2>
          <p>
            This site is for businesses. It isn&rsquo;t meant for children under
            13, and we don&rsquo;t knowingly collect their information.
          </p>

          <h2>Changes</h2>
          <p>
            If we change this policy, we&rsquo;ll post the new version here and
            update the date at the top.
          </p>

          <h2>Contact</h2>
          <p>
            Questions? Email Paid Creative LLC at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
