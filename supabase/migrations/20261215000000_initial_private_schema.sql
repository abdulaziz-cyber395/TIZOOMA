begin;

create extension if not exists pgcrypto;

create table if not exists public.personal_direction (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  owner_name text not null default '',
  vision text not null default '',
  values jsonb not null default '[]'::jsonb,
  principles jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint personal_direction_owner_unique unique (owner_id)
);

create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  reason text not null default '',
  desired_outcome text not null default '',
  timeframe text not null default '',
  status text not null default 'active'
    check (status in ('active', 'paused', 'completed', 'archived')),
  next_action text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint goals_owner_id_unique unique (owner_id, id)
);

create table if not exists public.goal_milestones (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  goal_id uuid not null,
  title text not null,
  due_date date,
  notes text not null default '',
  completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint goal_milestones_owner_goal_fkey
    foreign key (owner_id, goal_id)
    references public.goals(owner_id, id)
    on delete cascade
);

create table if not exists public.challenges (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  context text not null default '',
  contributing_factors text not null default '',
  constraints text not null default '',
  controllable_factors text not null default '',
  possible_responses text not null default '',
  chosen_next_step text not null default '',
  outcome text not null default '',
  lesson text not null default '',
  status text not null default 'open'
    check (status in ('open', 'exploring', 'action planned', 'reviewing', 'resolved', 'ongoing', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null default '',
  body text not null default '',
  entry_date date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.weekly_reflections (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  week_start date not null default (date_trunc('week', current_date)::date),
  moved_forward text not null default '',
  difficult text not null default '',
  learned text not null default '',
  change text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint weekly_reflections_owner_week_unique unique (owner_id, week_start)
);

create table if not exists public.development_areas (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  reason text not null default '',
  desired_improvement text not null default '',
  status text not null default 'active'
    check (status in ('active', 'paused', 'completed', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint development_areas_owner_id_unique unique (owner_id, id)
);

create table if not exists public.development_practice_sessions (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  development_area_id uuid not null,
  session_date date not null default current_date,
  activity text not null,
  observation text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint development_practice_owner_area_fkey
    foreign key (owner_id, development_area_id)
    references public.development_areas(owner_id, id)
    on delete cascade
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null default 'New conversation',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint conversations_owner_id_unique unique (owner_id, id)
);

create table if not exists public.companion_messages (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  conversation_id uuid not null,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  context_summary text,
  created_at timestamptz not null default now(),
  constraint companion_messages_owner_conversation_fkey
    foreign key (owner_id, conversation_id)
    references public.conversations(owner_id, id)
    on delete cascade
);

create index if not exists goals_owner_id_idx on public.goals(owner_id);
create index if not exists goal_milestones_owner_goal_idx
  on public.goal_milestones(owner_id, goal_id);
create index if not exists challenges_owner_id_idx on public.challenges(owner_id);
create index if not exists journal_entries_owner_entry_date_idx
  on public.journal_entries(owner_id, entry_date desc);
create index if not exists weekly_reflections_owner_week_idx
  on public.weekly_reflections(owner_id, week_start desc);
create index if not exists development_areas_owner_id_idx
  on public.development_areas(owner_id);
create index if not exists development_practice_owner_area_idx
  on public.development_practice_sessions(owner_id, development_area_id);
create index if not exists conversations_owner_id_idx
  on public.conversations(owner_id);
create index if not exists companion_messages_owner_conversation_idx
  on public.companion_messages(owner_id, conversation_id);
create index if not exists companion_messages_created_at_idx
  on public.companion_messages(created_at);

alter table public.personal_direction enable row level security;
alter table public.goals enable row level security;
alter table public.goal_milestones enable row level security;
alter table public.challenges enable row level security;
alter table public.journal_entries enable row level security;
alter table public.weekly_reflections enable row level security;
alter table public.development_areas enable row level security;
alter table public.development_practice_sessions enable row level security;
alter table public.conversations enable row level security;
alter table public.companion_messages enable row level security;

revoke all on table
  public.personal_direction,
  public.goals,
  public.goal_milestones,
  public.challenges,
  public.journal_entries,
  public.weekly_reflections,
  public.development_areas,
  public.development_practice_sessions,
  public.conversations,
  public.companion_messages
from public, anon, authenticated;

grant select, insert, update, delete on table
  public.personal_direction,
  public.goals,
  public.goal_milestones,
  public.challenges,
  public.journal_entries,
  public.weekly_reflections,
  public.development_areas,
  public.development_practice_sessions,
  public.conversations,
  public.companion_messages
to authenticated;

grant usage on schema public to authenticated;
revoke create on schema public from public, anon, authenticated;

drop policy if exists "Owners manage personal direction" on public.personal_direction;
drop policy if exists "Owners manage goals" on public.goals;
drop policy if exists "Owners manage goal milestones" on public.goal_milestones;
drop policy if exists "Owners manage challenges" on public.challenges;
drop policy if exists "Owners manage journal entries" on public.journal_entries;
drop policy if exists "Owners manage weekly reflections" on public.weekly_reflections;
drop policy if exists "Owners manage development areas" on public.development_areas;
drop policy if exists "Owners manage development practice sessions" on public.development_practice_sessions;
drop policy if exists "Owners manage conversations" on public.conversations;
drop policy if exists "Owners manage companion messages" on public.companion_messages;

create policy "Owners manage personal direction"
on public.personal_direction for all to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Owners manage goals"
on public.goals for all to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Owners manage goal milestones"
on public.goal_milestones for all to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Owners manage challenges"
on public.challenges for all to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Owners manage journal entries"
on public.journal_entries for all to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Owners manage weekly reflections"
on public.weekly_reflections for all to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Owners manage development areas"
on public.development_areas for all to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Owners manage development practice sessions"
on public.development_practice_sessions for all to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Owners manage conversations"
on public.conversations for all to authenticated
using ((select auth.uid()) = owner_id)
with check ((select auth.uid()) = owner_id);

create policy "Owners read companion messages"
on public.companion_messages for select to authenticated
using ((select auth.uid()) = owner_id);

create policy "Owners insert user companion messages"
on public.companion_messages for insert to authenticated
with check (
  (select auth.uid()) = owner_id
  and role = 'user'
);

create policy "Owners update user companion messages"
on public.companion_messages for update to authenticated
using ((select auth.uid()) = owner_id)
with check (
  (select auth.uid()) = owner_id
  and role = 'user'
);

create policy "Owners delete companion messages"
on public.companion_messages for delete to authenticated
using ((select auth.uid()) = owner_id);

commit;
