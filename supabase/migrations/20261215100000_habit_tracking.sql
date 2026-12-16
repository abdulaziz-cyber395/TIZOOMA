begin;

create table public.habits (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 100),
  description text not null default '',
  purpose text not null default '',
  category text not null default 'Personal',
  frequency text not null check (frequency in ('daily', 'selected_days', 'weekly_target')),
  weekdays smallint[] not null default '{}',
  weekly_target smallint,
  target_quantity numeric(10,2),
  target_unit text not null default '',
  target_duration_minutes smallint,
  start_date date not null default current_date,
  time_zone text not null default 'UTC',
  status text not null default 'active' check (status in ('active', 'paused', 'archived')),
  paused_since date,
  archived_on date,
  goal_id uuid,
  development_area_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint habits_owner_id_unique unique (owner_id, id),
  constraint habits_weekdays_valid check (
    cardinality(weekdays) <= 7 and weekdays <@ array[0,1,2,3,4,5,6]::smallint[]
  ),
  constraint habits_frequency_fields check (
    (frequency = 'daily' and cardinality(weekdays) = 0 and weekly_target is null)
    or (frequency = 'selected_days' and cardinality(weekdays) > 0 and weekly_target is null)
    or (frequency = 'weekly_target' and cardinality(weekdays) = 0 and weekly_target between 1 and 7)
  ),
  constraint habits_target_quantity_positive check (target_quantity is null or target_quantity > 0),
  constraint habits_target_duration_positive check (target_duration_minutes is null or target_duration_minutes > 0),
  constraint habits_pause_state check ((status = 'paused') = (paused_since is not null)),
  constraint habits_archive_state check ((status = 'archived') = (archived_on is not null)),
  constraint habits_goal_owner_fkey foreign key (owner_id, goal_id)
    references public.goals(owner_id, id) on delete set null (goal_id),
  constraint habits_development_owner_fkey foreign key (owner_id, development_area_id)
    references public.development_areas(owner_id, id) on delete set null (development_area_id)
);

create table public.habit_pause_periods (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  habit_id uuid not null,
  paused_on date not null,
  resumed_on date,
  created_at timestamptz not null default now(),
  constraint habit_pause_owner_habit_fkey foreign key (owner_id, habit_id)
    references public.habits(owner_id, id) on delete cascade,
  constraint habit_pause_dates_valid check (resumed_on is null or resumed_on >= paused_on),
  constraint habit_pause_owner_id_unique unique (owner_id, id)
);

create unique index habit_one_open_pause_idx on public.habit_pause_periods(owner_id, habit_id)
  where resumed_on is null;

create table public.habit_sessions (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  habit_id uuid not null,
  session_date date not null,
  status text not null check (status in ('completed', 'partial', 'missed')),
  quantity numeric(10,2),
  duration_minutes smallint,
  note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint habit_session_owner_habit_fkey foreign key (owner_id, habit_id)
    references public.habits(owner_id, id) on delete cascade,
  constraint habit_session_owner_date_unique unique (owner_id, habit_id, session_date),
  constraint habit_session_quantity_positive check (quantity is null or quantity > 0),
  constraint habit_session_duration_nonnegative check (duration_minutes is null or duration_minutes >= 0)
);

create index habits_owner_status_idx on public.habits(owner_id, status, start_date);
create index habit_sessions_owner_date_idx on public.habit_sessions(owner_id, session_date desc);
create index habit_sessions_owner_habit_date_idx on public.habit_sessions(owner_id, habit_id, session_date desc);
create index habit_pause_periods_owner_habit_date_idx on public.habit_pause_periods(owner_id, habit_id, paused_on);

alter table public.habits enable row level security;
alter table public.habit_pause_periods enable row level security;
alter table public.habit_sessions enable row level security;

revoke all on table public.habits, public.habit_pause_periods, public.habit_sessions from public, anon, authenticated;
grant select, insert, update, delete on table public.habits, public.habit_pause_periods, public.habit_sessions to authenticated;
grant usage on schema public to authenticated;

create policy "Owners manage habits" on public.habits for all to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "Owners manage habit pause periods" on public.habit_pause_periods for all to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "Owners manage habit sessions" on public.habit_sessions for all to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);

create function public.set_habit_status(p_habit_id uuid, p_status text, p_date date)
returns boolean
language plpgsql
set search_path = ''
as $$
declare
  current_status text;
  current_owner uuid := auth.uid();
begin
  if current_owner is null or p_status not in ('active', 'paused', 'archived') then
    return false;
  end if;

  select status into current_status
  from public.habits
  where id = p_habit_id and owner_id = current_owner
  for update;

  if not found then return false; end if;
  if current_status = p_status then return true; end if;

  if current_status = 'paused' then
    update public.habit_pause_periods
    set resumed_on = p_date
    where owner_id = current_owner and habit_id = p_habit_id and resumed_on is null;
  end if;

  if p_status = 'paused' then
    insert into public.habit_pause_periods (owner_id, habit_id, paused_on)
    values (current_owner, p_habit_id, p_date);
  end if;

  update public.habits
  set status = p_status,
      paused_since = case when p_status = 'paused' then p_date else null end,
      archived_on = case when p_status = 'archived' then p_date else null end,
      updated_at = now()
  where id = p_habit_id and owner_id = current_owner;

  return true;
end;
$$;

revoke all on function public.set_habit_status(uuid, text, date) from public, anon;
grant execute on function public.set_habit_status(uuid, text, date) to authenticated;

commit;
