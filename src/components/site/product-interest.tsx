"use client";

import { useActionState } from "react";
import { registerInterest } from "@/features/products/interest";

export function ProductInterest({ slug }: { slug: string }) {
  const [message, action, pending] = useActionState(registerInterest.bind(null, slug), "");
  return <form action={action} className="editor-fields">
    <label>Email for product updates<input type="email" name="email" required maxLength={160} /></label>
    <button className="button button-primary" disabled={pending}>Join the waiting list</button>
    <p role="status">{message}</p>
  </form>;
}
