import { requireAdmin } from "@/lib/admin-auth";
import { convertConcept, saveProduct } from "@/features/products/actions";
import { stages, type Product } from "@/features/products/model";

function ProductForm({ product }: { product?: Product }) {
  return <form className="editor-panel editor-fields" action={saveProduct}>
    {product && <input type="hidden" name="id" value={product.id} />}
    <label>Name<input name="name" defaultValue={product?.name} required maxLength={160} /></label>
    <label>URL slug<input name="slug" defaultValue={product?.slug} pattern="[a-z0-9]+(-[a-z0-9]+)*" required /></label>
    <label>Stage<select name="stage" defaultValue={product?.stage}>{stages.map(stage => <option key={stage}>{stage}</option>)}</select></label>
    <label className="field-wide">Overview<textarea name="overview" defaultValue={product?.overview} required /></label>
    <label className="checkbox-field"><input type="checkbox" name="published" defaultChecked={product?.published} /> Publish publicly</label>
    <button className="button button-primary">Save product</button>
  </form>;
}

export default async function ProductsAdmin() {
  const { supabase } = await requireAdmin();
  const [products, concepts, interest] = await Promise.all([
    supabase.from("products").select("*").order("name"),
    supabase.from("business_ideas").select("id,title").order("title"),
    supabase.from("product_interest").select("product_id,email").order("created_at"),
  ]);
  if (products.error || concepts.error || interest.error) throw new Error("Could not load the product workspace.");
  const linked = new Set(products.data.map(product => product.concept_id));
  const available = concepts.data.filter(concept => !linked.has(concept.id));
  return <><h1>Products</h1>
    {available.length > 0 && <form action={convertConcept} className="editor-fields">
      <label>Innovation concept<select name="concept">{available.map(concept =>
        <option key={concept.id} value={concept.id}>{concept.title}</option>
      )}</select></label>
      <button className="button button-secondary">Create product draft from concept</button>
    </form>}
    <h2>New product</h2><ProductForm />{products.data.map(product =>
    <details key={product.id}><summary>{product.name} ({product.published ? "Published" : "Draft"})</summary>
      <ProductForm product={product} /><h3>Waiting list</h3>
      <ul>{interest.data.filter(entry => entry.product_id === product.id).map(entry =>
        <li key={entry.email}>{entry.email}</li>
      )}</ul>
    </details>
  )}</>;
}
