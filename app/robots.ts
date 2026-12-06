// Keep at the app/ root: under the (next) route group, Next 16.4.3 does not build /robots.txt (it falls through to [slug] and 404s).
// Read at request time (no NEXT_PUBLIC_ prefix, not prerendered): one image serves any domain.
export const dynamic = "force-dynamic";

export default function robots() {
  const siteURL = process.env.SITE_URL || "http://localhost:3000";
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/utils/", "/studio/", "/api/"],
      },
    ],
    host: siteURL,
    sitemap: `${siteURL}/sitemap.xml`,
  };
}
