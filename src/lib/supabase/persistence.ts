import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { Habit, HabitSession, HabitSessionStatus, HabitStatus } from "@/lib/habits";
import { createId } from "@/lib/goals";

export type PersistenceResult =
  | { ok: true }
  | { ok: false; message: string };

async function getOwnerId() {
  const supabase = createSupabaseBrowserClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, ownerId: user?.id ?? null };
}

export async function loadHabitsRemote() {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to load your routines." };
  const [{ data: habits, error: habitsError }, { data: sessions, error: sessionsError }, { data: pauses, error: pausesError }] = await Promise.all([
    supabase.from("habits").select("*").eq("owner_id", ownerId).order("created_at", { ascending: true }),
    supabase.from("habit_sessions").select("id,habit_id,session_date,status,quantity,duration_minutes,note").eq("owner_id", ownerId).order("session_date", { ascending: false }),
    supabase.from("habit_pause_periods").select("habit_id,paused_on,resumed_on").eq("owner_id", ownerId).order("paused_on", { ascending: true }),
  ]);
  if (habitsError || sessionsError || pausesError) {
    return { ok: false as const, message: "Your routines could not be loaded. Please refresh and try again." };
  }
  const data: Habit[] = (habits ?? []).map((habit) => ({
    id: habit.id,
    name: habit.name,
    description: habit.description,
    purpose: habit.purpose,
    category: habit.category,
    timeOfDay: habit.time_of_day,
    frequency: habit.frequency,
    weekdays: habit.weekdays ?? [],
    weeklyTarget: habit.weekly_target,
    targetQuantity: habit.target_quantity,
    targetUnit: habit.target_unit,
    targetDurationMinutes: habit.target_duration_minutes,
    startDate: habit.start_date,
    timeZone: habit.time_zone,
    status: habit.status,
    pausedSince: habit.paused_since,
    archivedOn: habit.archived_on,
    goalId: habit.goal_id,
    developmentAreaId: habit.development_area_id,
    pausePeriods: (pauses ?? []).filter((period) => period.habit_id === habit.id).map((period) => ({ pausedOn: period.paused_on, resumedOn: period.resumed_on })),
  }));
  const records: HabitSession[] = (sessions ?? []).map((session) => ({
    id: session.id,
    habitId: session.habit_id,
    date: session.session_date,
    status: session.status,
    quantity: session.quantity,
    durationMinutes: session.duration_minutes,
    note: session.note,
  }));
  return { ok: true as const, data, sessions: records };
}

export type NewHabitInput = Omit<Habit, "id" | "status" | "pausedSince" | "archivedOn" | "pausePeriods">;

export async function createHabitRemote(habit: NewHabitInput) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to save this routine." };
  const { error } = await supabase.from("habits").insert({
    owner_id: ownerId,
    name: habit.name.trim(),
    description: habit.description.trim(),
    purpose: habit.purpose.trim(),
    category: habit.category,
    time_of_day: habit.timeOfDay,
    frequency: habit.frequency,
    weekdays: habit.weekdays,
    weekly_target: habit.weeklyTarget,
    target_quantity: habit.targetQuantity,
    target_unit: habit.targetUnit.trim(),
    target_duration_minutes: habit.targetDurationMinutes,
    start_date: habit.startDate,
    time_zone: habit.timeZone,
    goal_id: habit.goalId,
    development_area_id: habit.developmentAreaId,
  });
  return error ? { ok: false as const, message: "This routine could not be saved. Please check the details and try again." } : { ok: true as const };
}

export async function updateHabitRemote(habit: Habit) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to update this routine." };
  const { error } = await supabase.from("habits").update({
    name: habit.name.trim(),
    description: habit.description.trim(),
    purpose: habit.purpose.trim(),
    category: habit.category,
    time_of_day: habit.timeOfDay,
    frequency: habit.frequency,
    weekdays: habit.weekdays,
    weekly_target: habit.weeklyTarget,
    target_quantity: habit.targetQuantity,
    target_unit: habit.targetUnit.trim(),
    target_duration_minutes: habit.targetDurationMinutes,
    start_date: habit.startDate,
    time_zone: habit.timeZone,
    goal_id: habit.goalId,
    development_area_id: habit.developmentAreaId,
    updated_at: new Date().toISOString(),
  }).eq("id", habit.id).eq("owner_id", ownerId);
  return error ? { ok: false as const, message: "This routine could not be updated." } : { ok: true as const };
}

export async function updateHabitStatusRemote(habitId: string, status: HabitStatus, date: string) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to update this routine." };
  const { data, error } = await supabase.rpc("set_habit_status", {
    p_habit_id: habitId,
    p_status: status,
    p_date: date,
  });
  return error || !data
    ? { ok: false as const, message: "This routine could not be updated." }
    : { ok: true as const };
}

export async function recordHabitSessionRemote(session: {
  habitId: string;
  date: string;
  status: HabitSessionStatus;
  quantity: number | null;
  durationMinutes: number | null;
  note: string;
}) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to record this session." };
  const { error } = await supabase.from("habit_sessions").upsert({
    id: createId(),
    owner_id: ownerId,
    habit_id: session.habitId,
    session_date: session.date,
    status: session.status,
    quantity: session.quantity,
    duration_minutes: session.durationMinutes,
    note: session.note.trim(),
    updated_at: new Date().toISOString(),
  }, { onConflict: "owner_id,habit_id,session_date" });
  return error ? { ok: false as const, message: "This session could not be saved. Please try again." } : { ok: true as const };
}

export async function loadPersonalDirectionRemote() {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to load your direction." };

  const { data, error } = await supabase
    .from("personal_direction")
    .select("owner_name,vision,values,principles,updated_at")
    .eq("owner_id", ownerId)
    .maybeSingle();

  if (error) return { ok: false as const, message: "Your direction could not be loaded." };
  if (!data) return { ok: true as const, data: null };

  return {
    ok: true as const,
    data: {
      ownerName: data.owner_name,
      vision: data.vision,
      values: Array.isArray(data.values) ? data.values : [],
      principles: Array.isArray(data.principles) ? data.principles : [],
      updatedAt: data.updated_at,
    },
  };
}

export async function savePersonalDirectionRemote(direction: {
  ownerName: string;
  vision: string;
  values: unknown[];
  principles: unknown[];
}) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to save your direction." };

  const { error } = await supabase.from("personal_direction").upsert(
    {
      owner_id: ownerId,
      owner_name: direction.ownerName,
      vision: direction.vision,
      values: direction.values,
      principles: direction.principles,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "owner_id" },
  );

  return error
    ? { ok: false as const, message: "Your direction could not be saved." }
    : { ok: true as const };
}

export async function loadGoalsRemote() {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to load your goals." };

  const { data: goals, error: goalError } = await supabase
    .from("goals")
    .select("id,title,reason,desired_outcome,timeframe,status,next_action,updated_at")
    .eq("owner_id", ownerId)
    .neq("status", "archived")
    .order("updated_at", { ascending: false });

  if (goalError) return { ok: false as const, message: "Your goals could not be loaded." };

  const { data: milestones, error: milestoneError } = await supabase
    .from("goal_milestones")
    .select("id,goal_id,title,due_date,notes,completed")
    .eq("owner_id", ownerId);

  if (milestoneError) {
    return { ok: false as const, message: "Your milestones could not be loaded." };
  }

  return {
    ok: true as const,
    data: (goals ?? []).map((goal) => ({
      id: goal.id,
      title: goal.title,
      reason: goal.reason,
      desiredOutcome: goal.desired_outcome,
      timeframe: goal.timeframe,
      status: goal.status,
      nextAction: goal.next_action,
      updatedAt: goal.updated_at,
      milestones: (milestones ?? [])
        .filter((milestone) => milestone.goal_id === goal.id)
        .map((milestone) => ({
          id: milestone.id,
          title: milestone.title,
          dueDate: milestone.due_date ?? "",
          notes: milestone.notes,
          completed: milestone.completed,
        })),
    })),
  };
}

export async function saveGoalsRemote(goals: Array<{
  id: string;
  title: string;
  reason: string;
  desiredOutcome: string;
  timeframe: string;
  status: string;
  nextAction: string;
  milestones: Array<{
    id: string;
    title: string;
    dueDate: string;
    notes: string;
    completed: boolean;
  }>;
}>) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to save your goals." };

  for (const goal of goals) {
    if (!goal.title.trim()) continue;

    const { error } = await supabase.from("goals").upsert(
      {
        id: goal.id,
        owner_id: ownerId,
        title: goal.title,
        reason: goal.reason,
        desired_outcome: goal.desiredOutcome,
        timeframe: goal.timeframe,
        status: goal.status,
        next_action: goal.nextAction,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" },
    );
    if (error) return { ok: false as const, message: "A goal could not be saved." };

    for (const milestone of goal.milestones) {
      if (!milestone.title.trim()) continue;
      const { error: milestoneError } = await supabase.from("goal_milestones").upsert(
        {
          id: milestone.id,
          owner_id: ownerId,
          goal_id: goal.id,
          title: milestone.title,
          due_date: milestone.dueDate || null,
          notes: milestone.notes,
          completed: milestone.completed,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" },
      );
      if (milestoneError) {
        return { ok: false as const, message: "A milestone could not be saved." };
      }
    }
  }

  return { ok: true as const };
}

export async function deleteGoalRemote(goalId: string) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to delete this goal." };

  const { error } = await supabase
    .from("goals")
    .delete()
    .eq("id", goalId)
    .eq("owner_id", ownerId);

  return error
    ? { ok: false as const, message: "This goal could not be deleted." }
    : { ok: true as const };
}

export async function deleteGoalMilestoneRemote(goalId: string, milestoneId: string) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to remove this milestone." };

  const { error } = await supabase
    .from("goal_milestones")
    .delete()
    .eq("id", milestoneId)
    .eq("goal_id", goalId)
    .eq("owner_id", ownerId);

  return error
    ? { ok: false as const, message: "This milestone could not be removed." }
    : { ok: true as const };
}

export async function loadChallengesRemote() {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to load your challenges." };

  const { data, error } = await supabase
    .from("challenges")
    .select("*")
    .eq("owner_id", ownerId)
    .neq("status", "archived")
    .order("updated_at", { ascending: false });

  if (error) return { ok: false as const, message: "Your challenges could not be loaded." };

  return {
    ok: true as const,
    data: (data ?? []).map((challenge) => ({
      id: challenge.id,
      title: challenge.title,
      context: challenge.context,
      contributingFactors: challenge.contributing_factors,
      constraints: challenge.constraints,
      controllableFactors: challenge.controllable_factors,
      possibleResponses: challenge.possible_responses,
      chosenNextStep: challenge.chosen_next_step,
      outcome: challenge.outcome,
      lesson: challenge.lesson,
      status: challenge.status,
      updatedAt: challenge.updated_at,
    })),
  };
}

export async function saveChallengesRemote(challenges: Array<Record<string, unknown>>) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to save your challenges." };

  for (const challenge of challenges) {
    if (!String(challenge.title ?? "").trim()) continue;
    const { error } = await supabase.from("challenges").upsert(
      {
        id: challenge.id,
        owner_id: ownerId,
        title: challenge.title,
        context: challenge.context,
        contributing_factors: challenge.contributingFactors,
        constraints: challenge.constraints,
        controllable_factors: challenge.controllableFactors,
        possible_responses: challenge.possibleResponses,
        chosen_next_step: challenge.chosenNextStep,
        outcome: challenge.outcome,
        lesson: challenge.lesson,
        status: challenge.status,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" },
    );
    if (error) return { ok: false as const, message: "A challenge could not be saved." };
  }

  return { ok: true as const };
}

export async function deleteChallengeRemote(challengeId: string) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to delete this challenge." };

  const { error } = await supabase
    .from("challenges")
    .delete()
    .eq("id", challengeId)
    .eq("owner_id", ownerId);

  return error
    ? { ok: false as const, message: "This challenge could not be deleted." }
    : { ok: true as const };
}

export async function loadJournalRemote() {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to load your journal." };

  const { data: entries, error: entriesError } = await supabase
    .from("journal_entries")
    .select("id,title,body,entry_date,updated_at")
    .eq("owner_id", ownerId)
    .order("entry_date", { ascending: false });

  if (entriesError) return { ok: false as const, message: "Your journal could not be loaded." };

  const { data: reflection, error: reflectionError } = await supabase
    .from("weekly_reflections")
    .select("moved_forward,difficult,learned,change,updated_at")
    .eq("owner_id", ownerId)
    .order("week_start", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (reflectionError) {
    return { ok: false as const, message: "Your weekly reflection could not be loaded." };
  }

  return {
    ok: true as const,
    entries: (entries ?? []).map((entry) => ({
      id: entry.id,
      title: entry.title,
      body: entry.body,
      date: entry.entry_date,
      updatedAt: entry.updated_at,
    })),
    reflection: reflection
      ? {
          movedForward: reflection.moved_forward,
          difficult: reflection.difficult,
          learned: reflection.learned,
          change: reflection.change,
          updatedAt: reflection.updated_at,
        }
      : null,
  };
}

export async function saveJournalRemote(entries: Array<{
  id: string;
  title: string;
  body: string;
  date: string;
  updatedAt: string;
}>, reflection: {
  movedForward: string;
  difficult: string;
  learned: string;
  change: string;
}) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to save your journal." };

  for (const entry of entries) {
    if (!entry.title.trim() && !entry.body.trim()) continue;
    const { error } = await supabase.from("journal_entries").upsert(
      {
        id: entry.id,
        owner_id: ownerId,
        title: entry.title,
        body: entry.body,
        entry_date: entry.date,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" },
    );
    if (error) return { ok: false as const, message: "A journal entry could not be saved." };
  }

  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const week = weekStart.toISOString().slice(0, 10);

  const { error: reflectionError } = await supabase.from("weekly_reflections").upsert(
    {
      owner_id: ownerId,
      week_start: week,
      moved_forward: reflection.movedForward,
      difficult: reflection.difficult,
      learned: reflection.learned,
      change: reflection.change,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "owner_id,week_start" },
  );

  return reflectionError
    ? { ok: false as const, message: "Your weekly reflection could not be saved." }
    : { ok: true as const };
}

export async function deleteJournalEntryRemote(entryId: string) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to delete this entry." };

  const { error } = await supabase
    .from("journal_entries")
    .delete()
    .eq("id", entryId)
    .eq("owner_id", ownerId);

  return error
    ? { ok: false as const, message: "This journal entry could not be deleted." }
    : { ok: true as const };
}

export type DevelopmentPractice = {
  id: string;
  sessionDate: string;
  activity: string;
  observation: string;
};

export type DevelopmentArea = {
  id: string;
  title: string;
  reason: string;
  desiredImprovement: string;
  status: string;
  updatedAt: string;
  sessions: DevelopmentPractice[];
};

export async function loadDevelopmentRemote() {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to load your development areas." };

  const { data: areas, error: areasError } = await supabase
    .from("development_areas")
    .select("id,title,reason,desired_improvement,status,updated_at")
    .eq("owner_id", ownerId)
    .neq("status", "archived")
    .order("updated_at", { ascending: false });
  if (areasError) return { ok: false as const, message: "Your development areas could not be loaded." };

  const { data: sessions, error: sessionsError } = await supabase
    .from("development_practice_sessions")
    .select("id,development_area_id,session_date,activity,observation")
    .eq("owner_id", ownerId)
    .order("session_date", { ascending: false });
  if (sessionsError) return { ok: false as const, message: "Your practice notes could not be loaded." };

  return {
    ok: true as const,
    data: (areas ?? []).map((area) => ({
      id: area.id,
      title: area.title,
      reason: area.reason,
      desiredImprovement: area.desired_improvement,
      status: area.status,
      updatedAt: area.updated_at,
      sessions: (sessions ?? [])
        .filter((session) => session.development_area_id === area.id)
        .map((session) => ({
          id: session.id,
          sessionDate: session.session_date,
          activity: session.activity,
          observation: session.observation,
        })),
    })),
  };
}

export async function saveDevelopmentAreaRemote(area: Pick<DevelopmentArea, "id" | "title" | "reason" | "desiredImprovement" | "status">) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to save this development area." };
  const { error } = await supabase.from("development_areas").upsert({
    id: area.id,
    owner_id: ownerId,
    title: area.title,
    reason: area.reason,
    desired_improvement: area.desiredImprovement,
    status: area.status,
    updated_at: new Date().toISOString(),
  }, { onConflict: "id" });
  return error
    ? { ok: false as const, message: "This development area could not be saved." }
    : { ok: true as const };
}

export async function saveDevelopmentPracticeRemote(session: DevelopmentPractice & { developmentAreaId: string }) {
  const { supabase, ownerId } = await getOwnerId();
  if (!ownerId) return { ok: false as const, message: "Sign in to save this practice note." };
  const { error } = await supabase.from("development_practice_sessions").upsert({
    id: session.id,
    owner_id: ownerId,
    development_area_id: session.developmentAreaId,
    session_date: session.sessionDate,
    activity: session.activity,
    observation: session.observation,
    updated_at: new Date().toISOString(),
  }, { onConflict: "id" });
  return error
    ? { ok: false as const, message: "This practice note could not be saved." }
    : { ok: true as const };
}
