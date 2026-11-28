-- SMSA — Supabase schema
-- Run this once in the Supabase SQL Editor (see ADMIN-SETUP.md).
--
-- Two tables:
--   trials        — free-trial signups from the /start form.
--                   Private: no public access at all. New signups are
--                   inserted by the site's server using the service-role
--                   key; the owner reads and manages them from /admin
--                   while signed in.
--   site_settings — key/value settings the owner can change from the
--                   panel. Holds the package prices (public information,
--                   so anyone may read; only the signed-in owner writes).

-- ---------------------------------------------------------------- trials

create table if not exists public.trials (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  business_name text not null,
  owner_name text not null,
  whatsapp text not null,
  country text not null default 'Pakistan',
  currency text not null default 'PKR',
  business_type text not null default 'Retail shop',
  want text not null default 'Ad video',
  status text not null default 'new'
    check (status in ('new', 'contacted', 'converted', 'closed')),
  notes text
);

alter table public.trials enable row level security;

-- No anon policies on purpose: the public can neither read nor write
-- signups. Inserts from the website go through the service-role key,
-- which bypasses row level security.
drop policy if exists "trials: owner can read" on public.trials;
create policy "trials: owner can read"
  on public.trials for select
  to authenticated
  using (true);

drop policy if exists "trials: owner can update" on public.trials;
create policy "trials: owner can update"
  on public.trials for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "trials: owner can delete" on public.trials;
create policy "trials: owner can delete"
  on public.trials for delete
  to authenticated
  using (true);

drop policy if exists "trials: owner can insert" on public.trials;
create policy "trials: owner can insert"
  on public.trials for insert
  to authenticated
  with check (true);

create index if not exists trials_created_at_idx
  on public.trials (created_at desc);

-- ---------------------------------------------------------- site_settings

create table if not exists public.site_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

-- Prices are shown on the public website, so reads are open.
drop policy if exists "settings: anyone can read" on public.site_settings;
create policy "settings: anyone can read"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "settings: owner can write" on public.site_settings;
create policy "settings: owner can write"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

-- Seed the package prices with the current price list (the same values
-- as lib/pricing.js). Keys are price.<package-id>.<currency>; values are
-- the display strings shown on the site.
insert into public.site_settings (key, value) values
  ('price.days-10.PKR', 'Rs 5,000'),
  ('price.days-10.INR', '₹1,499'),
  ('price.days-10.USD', '$19'),
  ('price.days-20.PKR', 'Rs 8,000'),
  ('price.days-20.INR', '₹2,399'),
  ('price.days-20.USD', '$29'),
  ('price.month-30.PKR', 'Rs 10,000'),
  ('price.month-30.INR', '₹2,999'),
  ('price.month-30.USD', '$39')
on conflict (key) do nothing;
