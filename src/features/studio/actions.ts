"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin-auth";
import { createClient } from "@/lib/supabase/server";

export async function savePublication(form: FormData) {
  const { supabase } = await requireAdmin();
  const record = z.object({
    title: z.string().trim().min(3).max(160), kind: z.enum(["problem","case-study"]),
    industry: z.string().trim().min(2).max(120), body: z.string().trim().min(20).max(20000),
    outcome: z.string().trim().min(3).max(4000),
  }).parse(Object.fromEntries(form));
  const published = form.get("published") === "on";
  if (published && form.get("approved") !== "on") throw new Error("Confirm permission and editorial review before publishing.");
  const payload = { ...record, published };
  const id = form.get("id");
  const result = id ? await supabase.from("studio_publications").update(payload).eq("id",z.uuid().parse(id)) : await supabase.from("studio_publications").insert(payload);
  if (result.error) throw new Error("Could not save publication.");
  for (const path of ["/","/problems","/case-studies","/admin/publications"]) revalidatePath(path);
}

export async function signalProblem(form: FormData) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/account/login?next=%2Fproblems");
  const { error } = await supabase.from("problem_signals").insert({ publication_id: z.uuid().parse(form.get("id")), member_id: data.user.id });
  if (error && error.code !== "23505") throw new Error("Could not record interest.");
  redirect("/problems?recorded=1");
}
