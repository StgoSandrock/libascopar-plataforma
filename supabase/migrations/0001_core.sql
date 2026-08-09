create extension if not exists "pgcrypto";

create type public.branch as enum ('femenina', 'masculina');
create type public.match_status as enum ('scheduled', 'live', 'played', 'postponed', 'cancelled');
create type public.staff_role as enum ('viewer', 'editor', 'scorekeeper', 'administrator', 'superadmin');

create table public.seasons (
  id uuid primary key default gen_random_uuid(),
  year integer not null unique check (year between 2000 and 2100),
  name text not null,
  status text not null default 'draft' check (status in ('draft', 'active', 'archived')),
  created_at timestamptz not null default now()
);

create table public.schools (
  id uuid primary key default gen_random_uuid(),
  official_label text not null,
  full_name text not null,
  slug text not null unique,
  logo_path text,
  is_verified boolean not null default false,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  season_id uuid not null references public.seasons(id) on delete restrict,
  branch public.branch not null,
  name text not null,
  slug text not null,
  points_for_win integer not null default 2,
  points_for_loss integer not null default 1,
  unique (season_id, branch, slug)
);

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  season_id uuid not null references public.seasons(id) on delete restrict,
  category_id uuid not null references public.categories(id) on delete restrict,
  school_id uuid not null references public.schools(id) on delete restrict,
  unique (season_id, category_id, school_id)
);

create table public.venues (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text,
  maps_url text,
  created_at timestamptz not null default now()
);

create table public.matches (
  id uuid primary key default gen_random_uuid(),
  season_id uuid not null references public.seasons(id) on delete restrict,
  category_id uuid not null references public.categories(id) on delete restrict,
  round integer not null check (round > 0),
  starts_at timestamptz not null,
  venue_id uuid references public.venues(id) on delete set null,
  home_team_id uuid not null references public.teams(id) on delete restrict,
  away_team_id uuid not null references public.teams(id) on delete restrict,
  status public.match_status not null default 'scheduled',
  home_score integer check (home_score >= 0),
  away_score integer check (away_score >= 0),
  updated_at timestamptz not null default now(),
  constraint different_teams check (home_team_id <> away_team_id),
  constraint completed_score check (
    (status <> 'played') or
    (home_score is not null and away_score is not null and home_score <> away_score)
  )
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role public.staff_role not null default 'viewer',
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  before_value jsonb,
  after_value jsonb,
  created_at timestamptz not null default now()
);

create index matches_season_start_idx on public.matches (season_id, starts_at);
create index matches_category_status_idx on public.matches (category_id, status);
create index matches_home_team_idx on public.matches (home_team_id);
create index matches_away_team_idx on public.matches (away_team_id);
create index teams_school_idx on public.teams (school_id);

alter table public.seasons enable row level security;
alter table public.schools enable row level security;
alter table public.categories enable row level security;
alter table public.teams enable row level security;
alter table public.venues enable row level security;
alter table public.matches enable row level security;
alter table public.profiles enable row level security;
alter table public.audit_logs enable row level security;

create policy "public read seasons" on public.seasons for select using (status in ('active', 'archived'));
create policy "public read schools" on public.schools for select using (deleted_at is null);
create policy "public read categories" on public.categories for select using (true);
create policy "public read teams" on public.teams for select using (true);
create policy "public read venues" on public.venues for select using (true);
create policy "public read matches" on public.matches for select using (true);

create or replace function public.is_staff(required_roles public.staff_role[])
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles where id = auth.uid() and role = any(required_roles)); $$;

create policy "staff manage matches" on public.matches for all
using (public.is_staff(array['scorekeeper','administrator','superadmin']::public.staff_role[]))
with check (public.is_staff(array['scorekeeper','administrator','superadmin']::public.staff_role[]));

create policy "staff read own profile" on public.profiles for select using (id = auth.uid());
create policy "admins manage profiles" on public.profiles for all
using (public.is_staff(array['administrator','superadmin']::public.staff_role[]))
with check (public.is_staff(array['administrator','superadmin']::public.staff_role[]));

create policy "admins read audit" on public.audit_logs for select
using (public.is_staff(array['administrator','superadmin']::public.staff_role[]));
