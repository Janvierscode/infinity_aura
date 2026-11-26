import Link from "next/link";
import { createPublicClient } from "@/lib/supabase/public";
import { signalProblem } from "@/features/studio/actions";

export async function StudioBoard({ problems }: { problems: boolean }) {
  const { data, error } = await createPublicClient().from("studio_publications").select("*")
    .eq("published", true).eq("kind", problems ? "problem" : "case-study").order("title");
  if (error) throw new Error("Could not load publications.");
  return <section className="container section"><h1>{problems ? "Business Problem Hub" : "Case studies"}</h1>
    <p>{problems ? "Explore challenges reviewed by our studio and tell us which ones affect your team." : "Implementation accounts and verified outcomes from our work."}</p>
    {problems && <Link className="button button-primary" href="/problems/submit">Submit a business problem</Link>}
    {!data.length && <p>{problems ? "Reviewed problems will appear here once approved for public research." : "Our first approved case study will appear here."}</p>}
    {data.map(item => <article className="section prose-panel" key={item.id}>
      <span className="section-label">{item.industry}</span><h2>{item.title}</h2>
      <p style={{whiteSpace:"pre-line"}}>{item.body}</p><h3>{problems ? "Operational impact" : "Verified results"}</h3><p>{item.outcome}</p>
      {problems && <form action={signalProblem}><input type="hidden" name="id" value={item.id}/><button className="button button-secondary">I experience this problem too</button></form>}
    </article>)}
  </section>;
}
