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
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
