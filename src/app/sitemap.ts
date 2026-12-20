import type { MetadataRoute } from "next";
import { getCategories, getPopularProductSlugs, PRERENDERED_PRODUCTS } from "@/app/lib/products";
import { absoluteUrl } from "@/app/lib/seo";

/**
 * /sitemap.xml — static pages, categories and the prerendered products.
 * The rest of the sample catalog is left out on purpose (see `robots.ts`).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, slugs] = await Promise.all([
    getCategories(),
    getPopularProductSlugs(PRERENDERED_PRODUCTS),
  ]);

  return [
    { url: absoluteUrl("/"), changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/products"), changeFrequency: "daily", priority: 0.9 },
    ...categories.map((c) => ({
      url: absoluteUrl(`/categories/${c.slug}`),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...slugs.map((slug) => ({
      url: absoluteUrl(`/products/${slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/policies/returns"), changeFrequency: "yearly", priority: 0.3 },
    { url: absoluteUrl("/policies/terms"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/policies/privacy"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
