alter table public.products add column concept_id uuid unique
  references public.business_ideas(id) on delete set null;
