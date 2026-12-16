/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const path = require("node:path");
const { PGlite } = require("@electric-sql/pglite");

const migrationPath = path.join(
  __dirname,
  "..",
  "supabase",
  "migrations",
  "20261215000000_initial_private_schema.sql",
);
const habitMigrationPath = path.join(
  __dirname,
  "..",
  "supabase",
  "migrations",
  "20261215100000_habit_tracking.sql",
);
const habitOrganizationMigrationPath = path.join(
  __dirname,
  "..",
  "supabase",
  "migrations",
  "20261216100000_habit_organization.sql",
);

async function main() {
  const db = new PGlite();
  await db.exec(`
    create schema auth;
    create role anon;
    create role authenticated;
    create table auth.users (
      id uuid primary key
    );
    create function auth.uid()
    returns uuid
    language sql
    stable
    as $$
      select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
    $$;
    grant usage on schema auth to authenticated;
    grant execute on function auth.uid() to authenticated;
    create function gen_random_uuid()
    returns uuid
    language sql
    volatile
    as $$
      select md5(random()::text || clock_timestamp()::text)::uuid
    $$;
  `);

  const migration = fs
    .readFileSync(migrationPath, "utf8")
    .replace("create extension if not exists pgcrypto;", "");
  await db.exec(migration);
  await db.exec(fs.readFileSync(habitMigrationPath, "utf8"));
  await db.exec(fs.readFileSync(habitOrganizationMigrationPath, "utf8"));

  await db.exec(`
    insert into auth.users (id) values
      ('10000000-0000-0000-0000-000000000001'),
      ('20000000-0000-0000-0000-000000000002');
  `);

  await db.exec(`
    set role authenticated;
    select set_config('request.jwt.claim.sub',
      '10000000-0000-0000-0000-000000000001',
      false);
  `);

  await db.exec(`
    insert into public.personal_direction (owner_name, vision)
    values ('Alex', 'Build a thoughtful life');
  `);

  const ownDirection = await db.query(
    "select owner_name, vision from public.personal_direction",
  );
  if (ownDirection.rows.length !== 1) {
    throw new Error("Authenticated owner could not read own direction");
  }

  await db.exec(`
    insert into public.goals (title)
    values ('Communicate with clarity');
  `);
  const ownGoal = await db.query(
    "select id from public.goals",
  );

  await db.exec(`
    insert into public.habits (name, frequency, weekdays, time_zone)
    values ('Read', 'selected_days', array[1,3,5]::smallint[], 'Europe/London');
    insert into public.habits (name, frequency, weekly_target)
    values ('Study', 'weekly_target', 3);
  `);
  const ownHabits = await db.query("select id, name from public.habits order by name");
  const defaultHabitGroup = await db.query("select time_of_day from public.habits where name = 'Read'");
  if (defaultHabitGroup.rows[0]?.time_of_day !== "Any time") {
    throw new Error("Additive habit organization migration did not safely default existing habits");
  }
  const studyHabit = ownHabits.rows.find((habit) => habit.name === "Study");
  await db.exec(`
    insert into public.habit_sessions (habit_id, session_date, status, duration_minutes)
    values ('${studyHabit.id}', '2026-12-14', 'completed', 25);
  `);
  const visibleSessions = await db.query("select status, duration_minutes from public.habit_sessions");
  if (visibleSessions.rows.length !== 1 || visibleSessions.rows[0].duration_minutes !== 25) {
    throw new Error("Authenticated owner could not read their recorded routine session");
  }
  let duplicateSessionBlocked = false;
  try {
    await db.exec(`insert into public.habit_sessions (habit_id, session_date, status)
      values ('${studyHabit.id}', '2026-12-14', 'partial')`);
  } catch { duplicateSessionBlocked = true; }
  if (!duplicateSessionBlocked) throw new Error("Duplicate routine session for the same date was not blocked");
  await db.query("select public.set_habit_status($1, 'paused', '2026-12-15')", [studyHabit.id]);
  const pausedHabit = await db.query("select status, paused_since from public.habits where id = $1", [studyHabit.id]);
  if (pausedHabit.rows[0]?.status !== "paused" || new Date(pausedHabit.rows[0]?.paused_since).toISOString().slice(0, 10) !== "2026-12-15") {
    throw new Error(`Routine pause did not update status atomically: ${JSON.stringify(pausedHabit.rows)}`);
  }
  await db.query("select public.set_habit_status($1, 'active', '2026-12-16')", [studyHabit.id]);
  const pauseHistory = await db.query("select paused_on, resumed_on from public.habit_pause_periods where habit_id = $1", [studyHabit.id]);
  if (pauseHistory.rows.length !== 1 || new Date(pauseHistory.rows[0]?.resumed_on).toISOString().slice(0, 10) !== "2026-12-16") {
    throw new Error("Routine resumption did not preserve its pause history");
  }

  await db.exec(`
    insert into public.conversations (title)
    values ('First conversation');
  `);
  const ownConversation = await db.query(
    "select id from public.conversations",
  );

  await db.exec(`
    select set_config('request.jwt.claim.sub',
      '20000000-0000-0000-0000-000000000002',
      false);
  `);

  const otherHabits = await db.query("select id from public.habits");
  if (otherHabits.rows.length !== 0) throw new Error("Cross-owner routine read was not blocked");
  const otherStatusAttempt = await db.query("select public.set_habit_status($1, 'archived', '2026-12-15') as changed", [studyHabit.id]);
  if (otherStatusAttempt.rows[0]?.changed !== false) throw new Error("Cross-owner routine status mutation was not blocked");
  let crossOwnerHabitSessionBlocked = false;
  try {
    await db.exec(`insert into public.habit_sessions (owner_id, habit_id, session_date, status)
      values ('20000000-0000-0000-0000-000000000002', '${studyHabit.id}', '2026-12-15', 'completed')`);
  } catch { crossOwnerHabitSessionBlocked = true; }
  if (!crossOwnerHabitSessionBlocked) throw new Error("Cross-owner routine session insert was not blocked");

  const otherDirection = await db.query(
    "select owner_name, vision from public.personal_direction",
  );
  if (otherDirection.rows.length !== 0) {
    throw new Error("Cross-owner direction read was not blocked");
  }

  let crossOwnerMilestoneBlocked = false;
  try {
    await db.exec(`
      insert into public.goal_milestones (owner_id, goal_id, title)
      values (
        '20000000-0000-0000-0000-000000000002',
        '${ownGoal.rows[0].id}',
        'Cross-owner milestone'
      );
    `);
  } catch {
    crossOwnerMilestoneBlocked = true;
  }
  if (!crossOwnerMilestoneBlocked) {
    throw new Error("Cross-owner goal milestone insert was not blocked");
  }

  let crossOwnerConversationBlocked = false;
  try {
    await db.exec(`
      insert into public.companion_messages
        (owner_id, conversation_id, role, content)
      values (
        '20000000-0000-0000-0000-000000000002',
        '${ownConversation.rows[0].id}',
        'user',
        'Cross-owner message'
      );
    `);
  } catch {
    crossOwnerConversationBlocked = true;
  }
  if (!crossOwnerConversationBlocked) {
    throw new Error("Cross-owner companion message insert was not blocked");
  }

  await db.exec(`
    insert into public.conversations (title)
    values ('Own conversation');
  `);
  const ownNewConversation = await db.query(
    "select id from public.conversations",
  );
  const latestConversationId =
    ownNewConversation.rows[ownNewConversation.rows.length - 1].id;

  let assistantInsertBlocked = false;
  try {
    await db.exec(`
      insert into public.companion_messages
        (owner_id, conversation_id, role, content)
      values (
        '20000000-0000-0000-0000-000000000002',
        '${latestConversationId}',
        'assistant',
        'Fabricated assistant history'
      );
    `);
  } catch {
    assistantInsertBlocked = true;
  }
  if (!assistantInsertBlocked) {
    throw new Error("Authenticated assistant message insert was not blocked");
  }

  const migrationTables = [
    "personal_direction",
    "goals",
    "goal_milestones",
    "challenges",
    "journal_entries",
    "weekly_reflections",
    "development_areas",
    "development_practice_sessions",
    "conversations",
    "companion_messages",
    "habits",
    "habit_pause_periods",
    "habit_sessions",
  ];

  for (const table of migrationTables) {
    const result = await db.query(
      "select relrowsecurity from pg_class where oid = $1::regclass",
      [`public.${table}`],
    );
    if (!result.rows[0]?.relrowsecurity) {
      throw new Error(`RLS is not enabled on ${table}`);
    }
  }

  console.log("Migration executed successfully in PGlite");
  console.log("Authenticated owner access and cross-owner isolation passed");
  console.log("Cross-owner milestone and conversation inserts passed");
  console.log("Authenticated assistant-message injection passed");
  console.log("RLS enabled on all private tables");
  console.log("Routine session uniqueness and owner isolation passed");
  await db.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
