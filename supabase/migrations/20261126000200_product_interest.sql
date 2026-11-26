create table public.product_interest (
  product_id uuid not null references public.products(id) on delete cascade,
  email text not null check (length(email) between 3 and 160),
  created_at timestamptz not null default now(),
  primary key (product_id, email)
);
alter table public.product_interest enable row level security;
revoke all on public.product_interest from anon, authenticated, public;
grant select on public.product_interest to authenticated;
create policy "Admin reviews product interest" on public.product_interest for select to authenticated
using (private.is_admin() and (select auth.jwt()->>'aal') = 'aal2');

create function public.join_product_list(product_slug text, contact_email text) returns void
language plpgsql security definer set search_path = '' as $$
declare product_key uuid;
begin
  if contact_email is null or length(contact_email) > 160 or trim(contact_email) !~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$' then
    raise exception 'Invalid email address';
  end if;
  select id into strict product_key from public.products where slug = product_slug and published and stage <> 'Archived';
  insert into public.product_interest(product_id,email) values(product_key,lower(trim(contact_email))) on conflict do nothing;
end;
$$;
revoke all on function public.join_product_list(text,text) from public;
grant execute on function public.join_product_list(text,text) to anon, authenticated;
