import { requireAdmin } from "@/lib/admin-auth";
import { savePublication } from "@/features/studio/actions";
import type { StudioPublication } from "@/types/database";

function Editor({ item }: { item?: StudioPublication }) {
  return <form action={savePublication} className="editor-fields">
    {item && <input type="hidden" name="id" value={item.id}/>}
    <label>Type<select name="kind" defaultValue={item?.kind}><option value="problem">Anonymized problem</option><option value="case-study">Case study</option></select></label>
    <label>Public title<input name="title" defaultValue={item?.title} minLength={3} required/></label>
    <label>Industry<input name="industry" defaultValue={item?.industry} minLength={2} required/></label>
    <label className="field-wide">Public account<textarea name="body" defaultValue={item?.body} minLength={20} required/></label>
    <label className="field-wide">Impact or verified results<textarea name="outcome" defaultValue={item?.outcome} minLength={3} required/></label>
    <label><input name="approved" type="checkbox"/> I verified the facts, permission to publish, and removal of private information.</label>
    <label><input name="published" type="checkbox" defaultChecked={item?.published}/> Published</label>
    <button className="button button-primary">Save publication</button>
  </form>;
}
export default async function Publications() {
  const { supabase } = await requireAdmin();
  const publications = await supabase.from("studio_publications").select("*").order("title");
  const signals = await supabase.from("problem_signals").select("publication_id");
  if(publications.error || signals.error) throw new Error("Could not load editorial workspace.");
  return <section><h1>Studio publications</h1><h2>New publication</h2><Editor/>
    {publications.data.map(item => <details key={item.id}><summary>{item.title} ({item.published ? "Published" : "Draft"})</summary>
      {item.kind === "problem" && <p>{signals.data.filter(signal => signal.publication_id === item.id).length} members experience this problem.</p>}
      <Editor item={item}/></details>)}
  </section>;
}
