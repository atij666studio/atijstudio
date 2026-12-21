import { products, series, site } from "@/lib/site";

// Generated once at build time (required for the static GitHub Pages export).
export const dynamic = "force-static";

export default function sitemap() {
  const staticRoutes = ["", ...series.map((group) => group.href), "/plugins", "/technology", "/about", "/contact", "/legal"];
  const productRoutes = products.filter((p) => p.slug).map((p) => `/plugins/${p.slug}`);

  return [...staticRoutes, ...productRoutes].map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
  }));
}
