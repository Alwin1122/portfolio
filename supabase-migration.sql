-- Supabase SQL: Run this in your Supabase SQL editor

create table if not exists public.contact_submissions (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamp with time zone default timezone('utc', now()) not null
);

-- Enable Row Level Security
alter table public.contact_submissions enable row level security;

-- Allow anonymous inserts (for the contact form)
create policy "Allow anonymous inserts"
  on public.contact_submissions
  for insert
  to anon
  with check (true);

-- Only authenticated users (admins) can read submissions
create policy "Allow authenticated reads"
  on public.contact_submissions
  for select
  to authenticated
  using (true);

-- Index for faster queries
create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);
