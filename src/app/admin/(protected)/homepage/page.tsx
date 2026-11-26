import { requireAdmin } from "@/lib/admin-auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";

async function save(form: FormData) {
  "use server";
  const { supabase } = await requireAdmin();
  const copy = z.object({ headline: z.string().trim().min(3).max(140), introduction: z.string().trim().min(10).max(500) }).parse(Object.fromEntries(form));
  const { error } = await supabase.from("studio_home").update(copy).eq("id",true).select("id").single();
  if(error) throw new Error("Could not update homepage.");
  revalidatePath("/");
  revalidatePath("/admin/homepage");
}
export default async function HomepageEditor() {
  const { supabase } = await requireAdmin();
  const { data,error } = await supabase.from("studio_home").select("*").single();
  if(error) throw new Error("Could not load homepage.");
  return <section><h1>Homepage</h1><form className="editor-fields" action={save}>
    <label>Headline<input name="headline" defaultValue={data.headline} required maxLength={140}/></label>
    <label>Introduction<textarea name="introduction" defaultValue={data.introduction} required maxLength={500}/></label>
    <button className="button button-primary">Publish changes</button>
  </form></section>;
}
