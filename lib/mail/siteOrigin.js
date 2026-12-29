import { SITE_URL } from "@/lib/seo/site";

// The site the request came from (demo or live domain), for email images and
// links. Localhost isn't reachable from an inbox, so it falls back to the live
// domain.
export function siteOrigin(request) {
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host || /^(localhost|127\.0\.0\.1)(:|$)/.test(host)) return SITE_URL;

  const protocol = request.headers.get("x-forwarded-proto") || "https";
  return `${protocol}://${host}`;
}
