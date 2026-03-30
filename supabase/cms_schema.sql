create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.cms_sections (
  key text primary key,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lead_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text not null,
  website text,
  service text,
  budget text,
  timeline text,
  brief text not null,
  status text not null default 'new',
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists lead_submissions_created_at_idx
  on public.lead_submissions (created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists cms_sections_set_updated_at on public.cms_sections;
create trigger cms_sections_set_updated_at
before update on public.cms_sections
for each row
execute procedure public.set_updated_at();

create or replace function public.has_admin_users()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists(select 1 from public.admin_users);
$$;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists(
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

grant execute on function public.has_admin_users() to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;

alter table public.admin_users enable row level security;
alter table public.cms_sections enable row level security;
alter table public.lead_submissions enable row level security;

drop policy if exists "Admins can read admin users" on public.admin_users;
create policy "Admins can read admin users"
on public.admin_users
for select
to authenticated
using ((select public.is_admin()));

drop policy if exists "First user can claim admin access" on public.admin_users;
create policy "First user can claim admin access"
on public.admin_users
for insert
to authenticated
with check (
  user_id = (select auth.uid())
  and (
    (select public.has_admin_users()) = false
    or (select public.is_admin())
  )
);

drop policy if exists "Admins can remove admin users" on public.admin_users;
create policy "Admins can remove admin users"
on public.admin_users
for delete
to authenticated
using ((select public.is_admin()));

drop policy if exists "CMS sections are publicly readable" on public.cms_sections;
create policy "CMS sections are publicly readable"
on public.cms_sections
for select
to anon, authenticated
using (true);

drop policy if exists "Admins can insert CMS sections" on public.cms_sections;
create policy "Admins can insert CMS sections"
on public.cms_sections
for insert
to authenticated
with check ((select public.is_admin()));

drop policy if exists "Admins can update CMS sections" on public.cms_sections;
create policy "Admins can update CMS sections"
on public.cms_sections
for update
to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists "Anyone can submit leads" on public.lead_submissions;
create policy "Anyone can submit leads"
on public.lead_submissions
for insert
to anon, authenticated
with check (
  char_length(trim(name)) > 0
  and char_length(trim(email)) > 0
  and char_length(trim(company)) > 0
  and char_length(trim(brief)) > 0
);

drop policy if exists "Admins can read leads" on public.lead_submissions;
create policy "Admins can read leads"
on public.lead_submissions
for select
to authenticated
using ((select public.is_admin()));

drop policy if exists "Admins can update leads" on public.lead_submissions;
create policy "Admins can update leads"
on public.lead_submissions
for update
to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

do $$
begin
  if to_regclass('storage.objects') is not null then
    execute $policy$
      drop policy if exists "Public can view CMS media" on storage.objects;
    $policy$;

    execute $policy$
      create policy "Public can view CMS media"
      on storage.objects
      for select
      to anon, authenticated
      using (bucket_id = 'cms-media');
    $policy$;

    execute $policy$
      drop policy if exists "Admins can upload CMS media" on storage.objects;
    $policy$;

    execute $policy$
      create policy "Admins can upload CMS media"
      on storage.objects
      for insert
      to authenticated
      with check (
        bucket_id = 'cms-media'
        and (select public.is_admin())
      );
    $policy$;

    execute $policy$
      drop policy if exists "Admins can update CMS media" on storage.objects;
    $policy$;

    execute $policy$
      create policy "Admins can update CMS media"
      on storage.objects
      for update
      to authenticated
      using (
        bucket_id = 'cms-media'
        and (select public.is_admin())
      )
      with check (
        bucket_id = 'cms-media'
        and (select public.is_admin())
      );
    $policy$;

    execute $policy$
      drop policy if exists "Admins can delete CMS media" on storage.objects;
    $policy$;

    execute $policy$
      create policy "Admins can delete CMS media"
      on storage.objects
      for delete
      to authenticated
      using (
        bucket_id = 'cms-media'
        and (select public.is_admin())
      );
    $policy$;
  else
    raise notice 'Storage schema is not available yet. Create the cms-media bucket in Supabase Dashboard > Storage, then rerun the storage policy block if needed.';
  end if;
end $$;

/* ─── Client Feedback / Testimonials ──────────────────────────── */
create table if not exists public.client_feedbacks (
  id          uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_role text,
  company     text,
  project     text,
  rating      smallint not null check (rating between 1 and 5),
  quote       text not null,
  published   boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists client_feedbacks_created_at_idx
  on public.client_feedbacks (created_at desc);

alter table public.client_feedbacks enable row level security;

/* Anyone (anon) can submit a feedback */
drop policy if exists "Anyone can submit feedback" on public.client_feedbacks;
create policy "Anyone can submit feedback"
on public.client_feedbacks
for insert
to anon, authenticated
with check (
  char_length(trim(client_name)) > 0
  and char_length(trim(quote)) > 0
  and rating between 1 and 5
);

/* Only published feedbacks are publicly readable */
drop policy if exists "Published feedbacks are public" on public.client_feedbacks;
create policy "Published feedbacks are public"
on public.client_feedbacks
for select
to anon, authenticated
using (published = true or (select public.is_admin()));

/* Admins can update (toggle published, edit) */
drop policy if exists "Admins can update feedbacks" on public.client_feedbacks;
create policy "Admins can update feedbacks"
on public.client_feedbacks
for update
to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

/* Admins can delete */
drop policy if exists "Admins can delete feedbacks" on public.client_feedbacks;
create policy "Admins can delete feedbacks"
on public.client_feedbacks
for delete
to authenticated
using ((select public.is_admin()));
