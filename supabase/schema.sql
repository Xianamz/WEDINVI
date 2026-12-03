-- Paste this entire file into the Supabase SQL Editor (one project, one paste) and run it.
-- It creates every table, security policy, the realtime subscription, and the storage bucket
-- this app needs - nothing else to configure by hand afterward except creating the admin user
-- under Authentication > Users.

-- ---------------------------------------------------------------------------
-- wedding_config: a single row holding all admin-editable content as JSON.
-- ---------------------------------------------------------------------------
create table if not exists public.wedding_config (
  id int primary key default 1,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.wedding_config enable row level security;

create policy "Public read wedding_config" on public.wedding_config
  for select using (true);

create policy "Admin write wedding_config" on public.wedding_config
  for insert with check (auth.role() = 'authenticated');

create policy "Admin update wedding_config" on public.wedding_config
  for update using (auth.role() = 'authenticated');

-- ---------------------------------------------------------------------------
-- rsvps: guest responses. Anyone can submit one; only the admin can read full
-- rows (email/message are private) - guests look up their table via the
-- `rsvp_tables` view below instead.
-- ---------------------------------------------------------------------------
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null default '',
  attending boolean not null,
  guest_count int not null default 1,
  message text not null default '',
  table_number text not null default '',
  submitted_at bigint not null
);

alter table public.rsvps enable row level security;

create policy "Public insert rsvps" on public.rsvps
  for insert with check (true);

create policy "Admin read rsvps" on public.rsvps
  for select using (auth.role() = 'authenticated');

create policy "Admin update rsvps" on public.rsvps
  for update using (auth.role() = 'authenticated');

create policy "Admin delete rsvps" on public.rsvps
  for delete using (auth.role() = 'authenticated');

-- Public view exposing only what the "find my table" screen needs, so guests
-- (who aren't signed in) can look themselves up without seeing anyone else's
-- email or message. Views run with the owner's privileges, bypassing the
-- table's RLS for just these three columns.
create or replace view public.rsvp_tables as
  select first_name, last_name, table_number
  from public.rsvps
  where table_number <> '';

grant select on public.rsvp_tables to anon, authenticated;

-- ---------------------------------------------------------------------------
-- guest_list: optional RSVP-name validation + personalized invite codes.
-- Public read (guests need to check their name/code), admin-only write.
-- ---------------------------------------------------------------------------
create table if not exists public.guest_list (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  code text not null unique
);

alter table public.guest_list enable row level security;

create policy "Public read guest_list" on public.guest_list
  for select using (true);

create policy "Admin write guest_list" on public.guest_list
  for insert with check (auth.role() = 'authenticated');

create policy "Admin delete guest_list" on public.guest_list
  for delete using (auth.role() = 'authenticated');

-- ---------------------------------------------------------------------------
-- Realtime: let the app live-sync changes (admin edits, new RSVPs) to guests.
-- ---------------------------------------------------------------------------
alter publication supabase_realtime add table public.wedding_config;
alter publication supabase_realtime add table public.rsvps;
alter publication supabase_realtime add table public.guest_list;

-- ---------------------------------------------------------------------------
-- Storage: a public "media" bucket for background/gallery/video/music uploads.
-- Public read, admin-only write.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Public read media bucket" on storage.objects
  for select using (bucket_id = 'media');

create policy "Admin write media bucket" on storage.objects
  for insert with check (bucket_id = 'media' and auth.role() = 'authenticated');

create policy "Admin update media bucket" on storage.objects
  for update using (bucket_id = 'media' and auth.role() = 'authenticated');

create policy "Admin delete media bucket" on storage.objects
  for delete using (bucket_id = 'media' and auth.role() = 'authenticated');
