create table public.studio_home (
 id boolean primary key default true check(id), headline text not null, introduction text not null
);
insert into public.studio_home(headline,introduction) values ('Real problems. Intelligent software. Meaningful impact.','Infinity Aura Technologies discovers real-world business challenges, develops innovative software products, and helps organizations operate smarter through technology.');
alter table public.studio_home enable row level security;
revoke all on public.studio_home from public, anon, authenticated;
grant select on public.studio_home to anon,authenticated;
grant update(headline,introduction) on public.studio_home to authenticated;
create policy "Public studio home" on public.studio_home for select using(true);
create policy "Administrator edits home" on public.studio_home for update to authenticated using(private.is_admin() and (select auth.jwt()->>'aal')='aal2');
