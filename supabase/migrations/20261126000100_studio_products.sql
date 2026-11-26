create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  overview text not null,
  stage text not null check (stage in ('Concept','Researching','Validating','In Development','Prototype','Private Beta','Public Beta','Available','Archived')),
  published boolean not null default false
);
alter table public.products enable row level security;
revoke all on public.products from public, anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
create policy "Published products" on public.products for select using (published);
create policy "Administrator manages products" on public.products for all to authenticated
using (private.is_admin() and (select auth.jwt()->>'aal') = 'aal2')
with check (private.is_admin() and (select auth.jwt()->>'aal') = 'aal2');
