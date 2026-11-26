import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";

export default async function ProblemInbox() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("contact_enquiries")
    .select("id,subject,reference_number,status").eq("source_path", "/problems/submit").order("created_at", { ascending: false });
  if (error) throw new Error("Could not load the problem inbox.");
  return <section><h1>Business problem inbox</h1><p>Open a submission to review its workflow, record research notes, or contact the business.</p>
    {data.length ? <ul>{data.map(item => <li key={item.id}>
      <Link href={`/admin/leads/${item.id}`}>{item.subject}</Link> · {item.reference_number} · {item.status}
    </li>)}</ul> : <p>No business problems submitted yet.</p>}
  </section>;
}
