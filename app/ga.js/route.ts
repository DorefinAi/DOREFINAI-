// Serves the analytics loader for both the Next.js pages and the static pages in public/site.
// Google Tag Manager (GTM_ID, default below) is used when set. If GTM_ID is set to an empty value and
// GA_MEASUREMENT_ID is set, Google Analytics loads directly instead. Neither set: nothing is sent.
// window.dorefinTrack(name, params) pushes a dataLayer event, so a GTM trigger on event "contact_submit"
// (or a direct GA4 event) fires when a contact form succeeds.
export const dynamic = "force-dynamic";

const DEFAULT_GTM = "GTM-MKMQC488";

export function GET() {
  const gtm = (process.env.GTM_ID ?? DEFAULT_GTM).trim();
  const ga = (process.env.GA_MEASUREMENT_ID ?? "").trim();
  const useGtm = /^GTM-[A-Z0-9]{4,12}$/.test(gtm);
  const useGa = !useGtm && /^G-[A-Z0-9]{4,}$/.test(ga);

  const base =
    // The library (about 190 KB) loads once the page has finished loading, so it never competes with content.
    `function late(f){var g=function(){setTimeout(f,1200)};document.readyState==="complete"?g():addEventListener("load",g)}` +
    `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};` +
    `window.dorefinTrack=function(n,p){dataLayer.push(Object.assign({event:n},p||{}));` +
    (useGa ? `gtag("event",n,p||{});` : "") +
    `};`;
  const loader = useGtm
    ? `dataLayer.push({"gtm.start":new Date().getTime(),event:"gtm.js"});` +
      `var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtm.js?id=${gtm}";late(function(){document.head.appendChild(s)});`
    : useGa
      ? `gtag("js",new Date());gtag("config","${ga}");` +
        `var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${ga}";late(function(){document.head.appendChild(s)});`
      : "";
  const body = useGtm || useGa ? base + loader : "/* analytics disabled: set GTM_ID or GA_MEASUREMENT_ID */";
  return new Response(body, {
    headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
