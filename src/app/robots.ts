import type { MetadataRoute } from "next";
import { getPopularProductSlugs, PRERENDERED_PRODUCTS } from "@/app/lib/products";
import { absoluteUrl } from "@/app/lib/seo";

/**
 * The demo runs on a free hosting plan, and every page that isn't prerendered
 * costs a server call. Crawlers get the prerendered pages only: not the other
 * 50,000 sample products, and not the endless filter, sort and page URLs.
 * Visitors can still open all of them.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const slugs = await getPopularProductSlugs(PRERENDERED_PRODUCTS);
  return {
    rules: [
      {
        userAgent: "*",
        // The longest matching rule wins, so these override the two broad rules below.
        allow: ["/", "/_next/", ...slugs.map((slug) => `/products/${slug}$`)],
        disallow: [
          "/products/",
          "/*?",
          // Private, transactional and infinite-space URLs.
          "/account",
          "/cart",
          "/checkout",
          "/api/",
          "/auth/",
          "/search",
        ],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
