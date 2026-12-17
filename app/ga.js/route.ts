// Serves the GA4 loader so one env var (GA_MEASUREMENT_ID) covers both the Next.js pages and the static
// pages in public/site. With no ID set it serves an empty script, so nothing is sent to Google.
export const dynamic = "force-dynamic";

export function GET() {
  const id = (process.env.GA_MEASUREMENT_ID ?? "").trim();
  const body = /^G-[A-Z0-9]{4,}$/.test(id)
    ? `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","${id}");` +
      `var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${id}";document.head.appendChild(s);`
    : "/* analytics disabled: GA_MEASUREMENT_ID not set */";
  return new Response(body, {
    headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
