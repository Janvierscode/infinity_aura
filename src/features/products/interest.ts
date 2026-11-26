"use server";

import { z } from "zod";
import { createPublicClient } from "@/lib/supabase/public";

export async function registerInterest(slug: string, _: string, form: FormData) {
  const email = z.email().max(160).safeParse(form.get("email"));
  if (!email.success) return "Enter a valid email address.";
  const { error } = await createPublicClient().rpc("join_product_list", { product_slug: slug, contact_email: email.data });
  return error ? "Could not register interest. Please try again." : "Thank you. Your interest has been recorded.";
}
