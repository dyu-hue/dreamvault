create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

create table if not exists public.dreams (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text,
  content text not null check (char_length(content) <= 5000),
  summary text,
  emotions text[] not null default '{}',
  keywords text[] not null default '{}',
  insight text,
  suggestion text,
  analysis_status text not null default 'pending'
    check (analysis_status in ('pending', 'completed', 'failed')),
  analyzed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Safe to run when the dreams table already exists.
alter table public.dreams add column if not exists summary text;
alter table public.dreams add column if not exists emotions text[] not null default '{}';
alter table public.dreams add column if not exists keywords text[] not null default '{}';
alter table public.dreams add column if not exists insight text;
alter table public.dreams add column if not exists suggestion text;
alter table public.dreams add column if not exists analysis_status text not null default 'pending';
alter table public.dreams add column if not exists analyzed_at timestamptz;
alter table public.dreams drop constraint if exists dreams_analysis_status_check;
alter table public.dreams add constraint dreams_analysis_status_check
  check (analysis_status in ('pending', 'completed', 'failed'));
alter table public.dreams drop constraint if exists dreams_summary_length_check;
alter table public.dreams add constraint dreams_summary_length_check
  check (summary is null or char_length(summary) <= 50);
alter table public.dreams drop constraint if exists dreams_insight_length_check;
alter table public.dreams add constraint dreams_insight_length_check
  check (insight is null or char_length(insight) <= 100);

create index if not exists dreams_user_created_at_idx
  on public.dreams(user_id, created_at desc);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists dreams_set_updated_at on public.dreams;
create trigger dreams_set_updated_at
  before update on public.dreams
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.dreams enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can read own dreams" on public.dreams;
create policy "Users can read own dreams"
  on public.dreams for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create own dreams" on public.dreams;
create policy "Users can create own dreams"
  on public.dreams for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own dreams" on public.dreams;
create policy "Users can update own dreams"
  on public.dreams for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own dreams" on public.dreams;
create policy "Users can delete own dreams"
  on public.dreams for delete
  using (auth.uid() = user_id);
