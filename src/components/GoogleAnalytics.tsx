import Script from "next/script";

const MEASUREMENT_ID = "G-25RVM5T5GV";

// EEA, UK and Switzerland: no analytics cookies, because the site has no
// consent banner. Google still receives cookieless page counts from there.
const NO_COOKIE_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];

// Runs only on the live domain, so previews and local work don't count as
// visits. Page changes are tracked by GA4's enhanced measurement.
const script = `
if (location.hostname === "www.paidcreative.com") {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted"
  });
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    region: ${JSON.stringify(NO_COOKIE_REGIONS)}
  });
  gtag("js", new Date());
  gtag("config", "${MEASUREMENT_ID}", {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}";
  document.head.appendChild(s);
  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest('a[href*="calendar.app.google"]');
    if (link) {
      gtag("event", "book_call_click", {
        link_text: link.textContent.trim(),
        link_url: link.href
      });
    }
  });
}
`;

export default function GoogleAnalytics() {
  return (
    <Script id="google-analytics" strategy="afterInteractive">
      {script}
    </Script>
  );
}
