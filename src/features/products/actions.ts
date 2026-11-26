"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin-auth";
import { stages } from "./model";

export async function convertConcept(form: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.uuid().parse(form.get("concept"));
  const { data, error } = await supabase.from("business_ideas")
    .select("title,slug,summary").eq("id", id).single();
  if (error) throw new Error("Could not read this concept.");
  const saved = await supabase.from("products").upsert({
    name: data.title, slug: data.slug, overview: data.summary,
    concept_id: id, stage: "Concept", published: false,
  }, { onConflict: "concept_id", ignoreDuplicates: true });
  if (saved.error) throw new Error("Could not create the draft. Check whether its address is already in use.");
  revalidatePath("/admin/products");
}

export async function saveProduct(form: FormData) {
  const { supabase } = await requireAdmin();
  const product = z.object({
    name: z.string().trim().min(1).max(160),
    slug: z.string().max(160).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    overview: z.string().trim().min(1).max(20000),
    stage: z.enum(stages),
  }).parse(Object.fromEntries(form));
  const payload = { ...product, published: form.get("published") === "on" };
  const id = form.get("id");
  const result = id
    ? await supabase.from("products").update(payload).eq("id", z.uuid().parse(id)).select("id").single()
    : await supabase.from("products").insert(payload);
  if (result.error) throw new Error(result.error.code === "23505" ? "This product address is already in use." : "Could not save product.");
  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidatePath("/products/[slug]", "page");
}
