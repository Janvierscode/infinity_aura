import type { Metadata } from "next";
import Link from "next/link";
import { createPublicClient } from "@/lib/supabase/public";

export const metadata: Metadata = {
  title: "Software Products",
  description: "Software products from Infinity Aura Technologies and research opportunities in the Innovation Lab.",
};

export default async function ProductsPage({ searchParams }: {
  searchParams: Promise<{ q?: string | string[]; stage?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 120) : "";
  const requestedStage = typeof params.stage === "string" ? params.stage : "";
  const { data, error } = await createPublicClient().from("products").select("name,slug,stage,overview").eq("published", true).order("name");
  if (error) throw new Error("Could not load the product catalogue.");
  const stages = [...new Set(data.map(product => product.stage))].sort();
  const stage = stages.find(value => value === requestedStage) ?? "";
  const matches = data.filter(product => (!stage || product.stage === stage) &&
    (product.name + " " + product.overview).toLowerCase().includes(query.toLowerCase()));
  return (
    <section className="page-hero">
      <div className="container narrow">
        <h1>Software products</h1>
        {data.length ? <>
          <form action="/products" method="get" role="search" className="hero-actions">
            <label>Search products <input type="search" name="q" maxLength={120} defaultValue={query} /></label>
            <label>Development stage <select name="stage" defaultValue={stage}>
              <option value="">All stages</option>
              {stages.map(value => <option key={value}>{value}</option>)}
            </select></label>
            <button className="button button-primary" type="submit">Apply filters</button>
            {(query || stage) && <Link href="/products">Clear filters</Link>}
          </form>
          {requestedStage && !stage && <p>That stage is no longer available. Showing results across all stages.</p>}
          {matches.length ? <ul>{matches.map(product =>
            <li key={product.slug}><Link href={`/products/${product.slug}`}>{product.name}</Link> · {product.stage}<p>{product.overview}</p></li>
          )}</ul> : <p>No products match these filters.</p>}
        </> : <p>Our product catalogue has no published releases yet. Explore the concepts under research and help us understand which problems matter to your business.</p>}
        <div className="hero-actions">
          <Link className="button button-primary" href="/ideas">Explore the Innovation Lab</Link>
          <Link className="button button-secondary" href="/contact">Discuss your requirements</Link>
        </div>
      </div>
    </section>
  );
}
