-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- user_profiles: goal setup and calculated targets
create table public.user_profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,

  -- Goal
  goal text not null check (goal in ('cut', 'recomp', 'bulk', 'maintain')),
  goal_pace_lbs_per_week numeric(4,2),
  goal_weight_lbs numeric(6,2),
  estimated_goal_date date,

  -- Body stats
  age integer not null check (age >= 13 and age <= 100),
  biological_sex text not null check (biological_sex in ('male', 'female')),
  height_cm numeric(6,2) not null,
  weight_kg numeric(6,2) not null,

  -- Activity
  exercise_days integer not null check (exercise_days >= 0 and exercise_days <= 7),
  exercise_type text not null check (exercise_type in ('lifting', 'cardio', 'mixed', 'other')),
  session_length_minutes integer not null check (session_length_minutes >= 0),

  -- Calculated targets
  tdee numeric(8,2),
  deficit_kcal numeric(8,2),
  calories_target numeric(8,2),
  protein_g numeric(6,2),
  carbs_g numeric(6,2),
  fat_g numeric(6,2),

  -- Preferences
  unit_system text not null default 'imperial' check (unit_system in ('imperial', 'metric')),
  calorie_mode text not null default 'rollover' check (calorie_mode in ('daily_reset', 'rollover', 'weekly_budget')),
  rollover_cap integer not null default 300,
  debt_cap integer not null default 300,
  slot_distribution jsonb not null default '{"breakfast": 0.22, "lunch": 0.30, "dinner": 0.35, "snack": 0.13}'::jsonb,
  body_diagram_type text not null default 'neutral' check (body_diagram_type in ('male', 'female', 'neutral')),
  pace_warning_acknowledged boolean not null default false,
  onboarding_complete boolean not null default false,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  unique(user_id)
);

-- body_measurements: weekly check-ins
create table public.body_measurements (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,

  logged_at timestamptz not null default now(),
  weight_kg numeric(6,2),
  waist_cm numeric(6,2),
  stomach_cm numeric(6,2),
  chest_cm numeric(6,2),
  hips_cm numeric(6,2),
  arms_cm numeric(6,2),
  thighs_cm numeric(6,2),
  shoulders_cm numeric(6,2),
  body_fat_pct numeric(5,2)
);

-- Row Level Security
alter table public.user_profiles enable row level security;
alter table public.body_measurements enable row level security;

-- Policies: users can only see and modify their own data
create policy "Users can view own profile"
  on public.user_profiles for select
  using (auth.uid() = user_id);

create policy "Users can insert own profile"
  on public.user_profiles for insert
  with check (auth.uid() = user_id);

create policy "Users can update own profile"
  on public.user_profiles for update
  using (auth.uid() = user_id);

create policy "Users can view own measurements"
  on public.body_measurements for select
  using (auth.uid() = user_id);

create policy "Users can insert own measurements"
  on public.body_measurements for insert
  with check (auth.uid() = user_id);

create policy "Users can update own measurements"
  on public.body_measurements for update
  using (auth.uid() = user_id);

-- Auto-update updated_at on user_profiles
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger handle_updated_at
  before update on public.user_profiles
  for each row execute procedure public.handle_updated_at();

-- Delete policies
create policy "Users can delete own profile"
  on public.user_profiles for delete
  using (auth.uid() = user_id);

create policy "Users can delete own measurements"
  on public.body_measurements for delete
  using (auth.uid() = user_id);

-- Indexes for common queries
create index user_profiles_user_id_idx on public.user_profiles(user_id);
create index body_measurements_user_id_idx on public.body_measurements(user_id);
create index body_measurements_user_logged_idx on public.body_measurements(user_id, logged_at desc);
