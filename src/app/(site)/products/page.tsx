import type { Metadata } from "next";
import Link from "next/link";
import { createPublicClient } from "@/lib/supabase/public";

export const metadata: Metadata = {
  title: "Software Products",
  description: "Software products from Infinity Aura Technologies and research opportunities in the Innovation Lab.",
};

export default async function ProductsPage() {
  const { data, error } = await createPublicClient().from("products").select("name,slug,stage").eq("published", true).order("name");
  if (error) throw new Error("Could not load the product catalogue.");
  return (
    <section className="page-hero">
      <div className="container narrow">
        <h1>Software products</h1>
        {data.length ? <ul>{data.map(product =>
          <li key={product.slug}><Link href={`/products/${product.slug}`}>{product.name}</Link> · {product.stage}</li>
        )}</ul> : <p>Our product catalogue has no published releases yet. Explore the concepts under research and help us understand which problems matter to your business.</p>}
        <div className="hero-actions">
          <Link className="button button-primary" href="/ideas">Explore the Innovation Lab</Link>
          <Link className="button button-secondary" href="/contact">Discuss your requirements</Link>
        </div>
      </div>
    </section>
  );
}
