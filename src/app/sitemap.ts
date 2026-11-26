import type { MetadataRoute } from "next";
import { getPublishedIdeaSlugs, getServices } from "@/lib/content";
import { siteUrl } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, ideas] = await Promise.all([getServices(), getPublishedIdeaSlugs()]);
  const products = await createPublicClient().from("products").select("slug").eq("published",true);
  if (products.error) throw new Error("Could not load published product addresses.");
  const pages = ["", "/products", "/problems", "/problems/submit", "/case-studies", "/about", "/services", "/ideas", "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "" || path === "/ideas" ? "weekly" as const : "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  return pages.concat(
    products.data.map(({slug}) => ({url: `${siteUrl}/products/${slug}`, changeFrequency: "weekly" as const, priority: 0.85})),
    services.map(({ slug }) => ({ url: `${siteUrl}/services/${slug}`, changeFrequency: "monthly" as const, priority: 0.75 })),
    ideas.map(({ slug, updated_at }) => ({ url: `${siteUrl}/ideas/${slug}`, lastModified: updated_at, changeFrequency: "weekly" as const, priority: 0.8 })),
  );
}
