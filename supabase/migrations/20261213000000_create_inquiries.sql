create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  mode text not null check (mode in ('contact', 'demo')),
  full_name text not null check (char_length(btrim(full_name)) between 1 and 120),
  school_name text not null check (char_length(btrim(school_name)) between 1 and 160),
  email text not null check (char_length(email) between 3 and 254),
  phone text,
  class_range text,
  preferred_time text,
  message text,
  notes text,
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

revoke all on table public.inquiries from public, anon, authenticated;
grant insert on table public.inquiries to anon, authenticated;

create policy "Allow public inquiry submissions"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (true);