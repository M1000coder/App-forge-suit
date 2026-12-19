-- AppForge Suite optional Supabase schema.
-- Run in the Supabase SQL editor, then add row-level-security policies per table.
-- owner_id references auth.users; public pages need narrow public-read/insert policies.

create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  created_at timestamptz default now()
);

-- 1 Notes
create table if not exists pages (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  parent_id uuid references pages(id) on delete cascade,
  title text not null,
  blocks jsonb not null default '[]',
  created_at timestamptz default now(), updated_at timestamptz default now()
);

-- 2 Todo
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null
);
create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references projects(id) on delete cascade,
  title text not null, due date, priority text default 'normal',
  rrule text, done boolean default false,
  created_at timestamptz default now()
);

-- 3 Link page
create table if not exists links (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  label text not null, url text not null, position int default 0, clicks int default 0
);

-- 4 Booking
create table if not exists availability (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  slug text unique not null, title text not null,
  duration_minutes int default 30, day_start time default '09:00', day_end time default '17:00'
);
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null, email text not null,
  starts_at timestamptz not null, ends_at timestamptz not null,
  status text default 'confirmed', created_at timestamptz default now()
);

-- 5 Shortener
create table if not exists short_links (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  code text unique not null, url text not null, created_at timestamptz default now()
);
create table if not exists short_clicks (
  id bigint generated always as identity primary key,
  short_link_id uuid not null references short_links(id) on delete cascade,
  clicked_at timestamptz default now(), country text, device text
);

-- 6 Forms
create table if not exists forms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null, questions jsonb not null default '[]'
);
create table if not exists form_responses (
  id uuid primary key default gen_random_uuid(),
  form_id uuid not null references forms(id) on delete cascade,
  answers jsonb not null, created_at timestamptz default now()
);

-- 7 Kanban
create table if not exists boards (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade, title text not null
);
create table if not exists board_columns (
  id uuid primary key default gen_random_uuid(),
  board_id uuid not null references boards(id) on delete cascade,
  title text not null, position int default 0
);
create table if not exists cards (
  id uuid primary key default gen_random_uuid(),
  column_id uuid not null references board_columns(id) on delete cascade,
  title text not null, position int default 0
);

-- 8 Habits
create table if not exists habits (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade, name text not null
);
create table if not exists habit_checkins (
  habit_id uuid not null references habits(id) on delete cascade,
  day date not null, primary key (habit_id, day)
);

-- 9 Split expenses
create table if not exists expense_groups (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null, members text[] not null default '{}'
);
create table if not exists expenses (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references expense_groups(id) on delete cascade,
  title text not null, payer text not null, amount_cents int not null,
  participants text[] not null default '{}', shares jsonb
);

-- 10 Newsletter
create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text, email text not null, status text default 'subscribed',
  unique (owner_id, email)
);
create table if not exists campaigns (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  subject text not null, body text not null, status text default 'draft',
  sent_at timestamptz
);

-- 11 Digital products + 18 Shop (shared orders)
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('digital','physical')),
  name text not null, description text, price_cents int not null, stock int,
  file_path text
);
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  email text, items jsonb not null default '[]', total_cents int not null,
  status text default 'pending', stripe_session_id text unique,
  created_at timestamptz default now()
);

-- 12 Recordings (files in private Storage bucket)
create table if not exists recordings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text, storage_path text not null, duration_seconds numeric,
  created_at timestamptz default now()
);

-- 13 Language
create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  language text not null, title text not null, questions jsonb not null
);
create table if not exists learner_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  xp int default 0, streak int default 0, last_day date
);

-- 14 AI chat + 15 Copy
create table if not exists conversations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text, messages jsonb not null default '[]', updated_at timestamptz default now()
);
create table if not exists copy_history (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, text text not null, created_at timestamptz default now()
);

-- 16 Realtime chat
create table if not exists rooms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade, name text not null
);
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references rooms(id) on delete cascade,
  author_id uuid references auth.users(id) on delete set null,
  author_name text, text text not null, created_at timestamptz default now()
);

-- 17 Automations
create table if not exists automations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null, trigger text not null, filter text,
  action text not null, target text, enabled boolean default true
);
create table if not exists automation_jobs (
  id uuid primary key default gen_random_uuid(),
  automation_id uuid not null references automations(id) on delete cascade,
  event jsonb not null, status text default 'queued', attempts int default 0,
  last_error text, created_at timestamptz default now()
);

-- Enable RLS everywhere; add your policies before exposing tables.
do $$
declare t text;
begin
  foreach t in array array[
    'profiles','pages','projects','tasks','links','availability','bookings',
    'short_links','short_clicks','forms','form_responses','boards','board_columns',
    'cards','habits','habit_checkins','expense_groups','expenses','contacts',
    'campaigns','products','orders','recordings','lessons','learner_progress',
    'conversations','copy_history','rooms','messages','automations','automation_jobs'
  ] loop
    execute format('alter table %I enable row level security', t);
  end loop;
end $$;
