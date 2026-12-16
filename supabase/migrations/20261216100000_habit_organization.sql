begin;

alter table public.habits
  add column time_of_day text not null default 'Any time'
  check (time_of_day in ('Any time', 'Morning', 'Afternoon', 'Evening'));

commit;
