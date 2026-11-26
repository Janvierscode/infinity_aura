"use server";

import { z } from "zod";
import { submitContactEnquiry, type ContactFormState } from "@/features/enquiries/actions";

const intake = z.object({
  subject: z.string().trim().min(3).max(160),
  workflow: z.string().trim().min(10).max(1500),
  impact: z.string().trim().max(800),
  outcome: z.string().trim().min(3).max(800),
  budget: z.string().trim().max(120),
  industry: z.string().trim().max(100),
  consent: z.literal("on"),
});

export async function submitProblem(previous: ContactFormState, form: FormData): Promise<ContactFormState> {
  const result = intake.safeParse(Object.fromEntries(form));
  if (!result.success) return { status: "error", message: "Check the problem details and privacy consent." };
  const details = result.data;
  form.set("sourcePath", "/problems/submit");
  form.set("message", [
    ["Workflow", details.workflow], ["Industry", details.industry], ["Impact", details.impact],
    ["Desired outcome", details.outcome], ["Budget or existing spend", details.budget],
    ["Consent", "Private review and contact about this submission"],
  ].filter(([, value]) => value).map(([label, value]) => label + ": " + value).join("\n\n"));
  return submitContactEnquiry(previous, form);
}
