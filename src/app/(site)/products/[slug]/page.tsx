import { notFound } from "next/navigation";
import Link from "next/link";
import { ProductInterest } from "@/components/site/product-interest";
import { createPublicClient } from "@/lib/supabase/public";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data, error } = await createPublicClient().from("products").select("name,overview,stage").eq("published", true).eq("slug", slug).maybeSingle();
  if (error) throw new Error("Could not load product.");
  if (!data) notFound();
  return <article className="container section prose-panel">
    <Link href="/products">All products</Link>
    <p className="section-label">{data.stage}</p><h1>{data.name}</h1>
    <p style={{ whiteSpace: "pre-line" }}>{data.overview}</p>
    <Link className="button button-primary" href="/contact">Enquire about this product</Link>
    {data.stage !== "Archived" && <ProductInterest slug={slug} />}
  </article>;
}
