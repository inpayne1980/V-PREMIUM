create extension if not exists pgcrypto;

-- Profiles table
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid null,
  handle text unique not null,
  display_name text,
  bio text,
  avatar_url text,
  theme jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Links table
create table if not exists links (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  url text not null,
  position int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Events table
create table if not exists events (
  id bigserial primary key,
  profile_id uuid,
  type text,
  meta jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

-- Seed demo profile and links
insert into profiles(handle, display_name, bio, avatar_url)
values ('demo','Brian — Vendo Demo', 'Premium demo profile', 'https://placehold.co/128x128')
on conflict (handle) do nothing;

-- Insert demo links tied to the demo profile
with p as (select id from profiles where handle='demo')
insert into links(profile_id, title, url, position)
select id, 'Visit Vendo Docs', 'https://vendo.bio', 1 from p
on conflict do nothing;

with p as (select id from profiles where handle='demo')
insert into links(profile_id, title, url, position)
select id, 'Contact', 'mailto:hello@vendo.bio', 2 from p
on conflict do nothing;

-- Row Level Security (RLS) policies for demo
-- Enable RLS on profiles and links
alter table profiles enable row level security;
alter table links enable row level security;
alter table events enable row level security;

-- Public selects for profiles (allow read for all)
create policy "public_select_profiles" on profiles
  for select using (true);

-- Owners can insert profiles (for demo only; in production use server-side)
create policy "owner_insert_profiles" on profiles
  for insert with check (auth.role() = 'authenticated' or true);

-- Owners can update/delete their profile rows when owner_id matches auth.uid()
create policy "owner_manage_profiles" on profiles
  for update, delete using (owner_id = auth.uid()) with check (owner_id = auth.uid());

-- Public selects for links (allow read for all)
create policy "public_select_links" on links
  for select using (is_active = true);

-- Allow owners to insert links if they own the profile the link belongs to
create policy "owner_insert_links" on links
  for insert with check (exists (select 1 from profiles p where p.id = links.profile_id and p.owner_id = auth.uid()));

-- Allow owners to update/delete links if they own the profile
create policy "owner_manage_links" on links
  for update, delete using (exists (select 1 from profiles p where p.id = links.profile_id and p.owner_id = auth.uid()))
  with check (exists (select 1 from profiles p where p.id = links.profile_id and p.owner_id = auth.uid()));

-- Events: allow inserts from server role or from authenticated users for their profile
create policy "insert_events_service" on events
  for insert with check (auth.role() = 'service_role');

create policy "insert_events_owner" on events
  for insert with check (exists (select 1 from profiles p where p.id = events.profile_id and p.owner_id = auth.uid()));

-- Allow public select on events (optional, limited)
create policy "public_select_events" on events
  for select using (true);
