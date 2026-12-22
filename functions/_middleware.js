// 410 Gone for permanently removed URLs (GSC coverage 404 list, 22 Dec 2026).
// Cloudflare Pages _redirects cannot return 410 (only 301/302/303/307/308/200),
// so a Pages Function middleware handles it. _routes.json limits invocation
// to the gone patterns only; every other request is untouched static serving.
const GONE_EXACT = new Set([
  // Deleted calculators (live GPA calculators are NOT in this list)
  "/term-insurance-calculator/","/gst-calculator/","/rd-calculator/","/age-calculator/",
  "/upsc-age-calculator/","/emi-calculator/","/ibps-age-calculator/","/bmi-calculator/",
  "/emergency-fund-calculator/","/car-loan-emi-calculator/","/fd-calculator/","/nps-calculator/",
  "/ssc-age-calculator/","/income-tax-calculator/","/home-loan-emi-calculator/","/sip-calculator/",
  "/attendance-calculator/","/ppf-calculator/","/post-office-time-deposit-calculator/",
  "/bike-loan-emi-calculator/","/scss-calculator/",
  // Other gone pages from the GSC list
  "/business-location/karnataka/bangalore/",
  "/education/schools/uk/100-high-schools-england/",
  "/education/schools/usa/100-public-high-schools/",
  "/education/schools/global/100-boarding-schools/",
  "/education/schools/australia/100-secondary-schools/",
  "/education/schools/canada/100-high-schools/",
  "/top-web3-developers-in-india/",
]);
const GONE_PATTERNS = [
  /^\/web-stories(\/|$)/,
  /^\/wp-admin(\/|$)/,
  /^\/wp-content(\/|$)/,
  /^\/wp-includes(\/|$)/,
  /^\/wp-login\.php$/,
  /\/feed\/?$/,
  /^\/business-(category|location)\/.+\/page\/\d+\/?$/,
];
export async function onRequest(context) {
  const { pathname } = new URL(context.request.url);
  const path = pathname.endsWith("/") || pathname.includes(".") ? pathname : pathname + "/";
  if (GONE_EXACT.has(path) || GONE_PATTERNS.some((p) => p.test(pathname))) {
    return new Response(
      "<!doctype html><html><head><title>410 Gone</title><meta name=\"robots\" content=\"noindex\"></head>" +
      "<body><h1>410 Gone</h1><p>This page has been permanently removed.</p>" +
      "<p><a href=\"https://visitbest.in/\">VisitBest home</a></p></body></html>",
      { status: 410, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=86400" } }
    );
  }
  return context.next();
}
