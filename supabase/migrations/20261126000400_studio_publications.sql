create table public.studio_publications (
 id uuid primary key default gen_random_uuid(),
 kind text not null check (kind in ('problem','case-study')),
 title text not null, industry text not null, body text not null,
 outcome text not null, published boolean not null default false
);
alter table public.studio_publications enable row level security;
revoke all on public.studio_publications from public,anon,authenticated;
grant select on public.studio_publications to anon,authenticated;
grant insert,update on public.studio_publications to authenticated;
create policy "Public editorial content" on public.studio_publications for select using(published);
create policy "Admin editorial access" on public.studio_publications for all to authenticated
using(private.is_admin() and (select auth.jwt()->>'aal')='aal2')
with check(private.is_admin() and (select auth.jwt()->>'aal')='aal2');
create table public.problem_signals (
 publication_id uuid references public.studio_publications on delete cascade,
 member_id uuid default auth.uid() references auth.users on delete cascade,
 primary key(publication_id,member_id)
);
alter table public.problem_signals enable row level security;
revoke all on public.problem_signals from public,anon,authenticated;
grant select,insert on public.problem_signals to authenticated;
create policy "Members signal published problems" on public.problem_signals for insert to authenticated with check
(member_id=(select auth.uid()) and exists(select 1 from public.studio_publications p where p.id=publication_id and p.published and p.kind='problem'));
create policy "Private signals" on public.problem_signals for select to authenticated using
(member_id=(select auth.uid()) or (private.is_admin() and (select auth.jwt()->>'aal')='aal2'));
