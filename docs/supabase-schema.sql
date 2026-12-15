-- Schema para armazenamento de submissões do formulário de contactos (Supabase / PostgreSQL)

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text not null check (subject in ('contact', 'booking', 'partnership')),
  message text not null check (char_length(message) between 10 and 5000),
  phone text,
  event_type text,
  event_date date,
  location text,
  ip text
);

create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);

alter table public.contact_submissions enable row level security;

create policy "Inserção anónima permitida via service role"
  on public.contact_submissions
  for insert
  to anon
  with check (true);
