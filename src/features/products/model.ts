export const stages = ["Concept", "Researching", "Validating", "In Development", "Prototype", "Private Beta", "Public Beta", "Available", "Archived"] as const;
export type Product = {
  id: string;
  concept_id: string | null;
  name: string;
  slug: string;
  overview: string;
  stage: typeof stages[number];
  published: boolean;
};
