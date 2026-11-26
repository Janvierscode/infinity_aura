"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitProblem } from "@/features/problems/actions";

export default function SubmitProblemPage() {
  const [state, action, pending] = useActionState(submitProblem, { status: "idle", message: "" });
  if (state.status === "success") return <section className="container section narrow" role="status">
    <h1>Problem received</h1><p>Your reference is <strong>{state.reference}</strong>.</p>
    <p>Our studio will review your workflow and may contact you to discuss research or a custom solution.</p>
    <Link href="/products">Explore our products</Link>
  </section>;
  return <section className="container section narrow"><h1>Submit a business problem</h1>
    <p>Tell us where work slows down. Our team reviews submissions privately. Please leave out customer records and confidential documents.</p>
    <form className="editor-panel editor-fields" action={action}>
      <label>Contact name<input name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={160} required /></label>
      <label>Organization (optional)<input name="organization" maxLength={120} /></label>
      <label>Industry (optional)<input name="industry" maxLength={100} /></label>
      <label className="field-wide">Problem title<input name="subject" minLength={3} maxLength={160} required /></label>
      <label className="field-wide">How does the work happen today?<textarea name="workflow" minLength={10} maxLength={1500} required /></label>
      <label className="field-wide">Who is affected and how often? (optional)<textarea name="impact" maxLength={800} /></label>
      <label className="field-wide">What outcome would help?<textarea name="outcome" minLength={3} maxLength={800} required /></label>
      <label>Budget or current spend (optional)<input name="budget" maxLength={120} /></label>
      <label className="field-wide checkbox-field"><input type="checkbox" name="consent" required /> I agree to private review and contact about this submission.</label>
      <Link href="/privacy">Privacy policy</Link>
      <button className="button button-primary" disabled={pending}>{pending ? "Submitting..." : "Submit problem"}</button>
      {state.message && <p role="alert">{state.message} {Object.values(state.errors ?? {}).flat().join(" ")}</p>}
    </form>
  </section>;
}
