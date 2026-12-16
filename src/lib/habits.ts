export type HabitFrequency = "daily" | "selected_days" | "weekly_target";
export type HabitStatus = "active" | "paused" | "archived";
export type HabitTimeOfDay = "Any time" | "Morning" | "Afternoon" | "Evening";
export type HabitSessionStatus = "completed" | "partial" | "missed";

export type Habit = {
  id: string;
  name: string;
  description: string;
  purpose: string;
  category: string;
  timeOfDay: HabitTimeOfDay;
  frequency: HabitFrequency;
  weekdays: number[];
  weeklyTarget: number | null;
  targetQuantity: number | null;
  targetUnit: string;
  targetDurationMinutes: number | null;
  startDate: string;
  timeZone: string;
  status: HabitStatus;
  pausedSince: string | null;
  archivedOn: string | null;
  goalId: string | null;
  developmentAreaId: string | null;
  pausePeriods: Array<{ pausedOn: string; resumedOn: string | null }>;
};

export type HabitSession = {
  id: string;
  habitId: string;
  date: string;
  status: HabitSessionStatus;
  quantity: number | null;
  durationMinutes: number | null;
  note: string;
};

export function localDateInZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function isoWeekday(date: string) {
  return new Date(`${date}T12:00:00Z`).getUTCDay();
}

export function isHabitScheduledOn(habit: Habit, date: string) {
  if (!isHabitActiveOn(habit, date)) return false;
  if (habit.frequency === "weekly_target") return false;
  if (habit.frequency === "daily") return true;
  return habit.weekdays.includes(isoWeekday(date));
}

export function isHabitActiveOn(habit: Habit, date: string) {
  if (date < habit.startDate || (habit.archivedOn && date >= habit.archivedOn)) return false;
  if (habit.pausePeriods.some((period) => date >= period.pausedOn && (!period.resumedOn || date < period.resumedOn))) return false;
  if (habit.status === "paused" && habit.pausedSince && date >= habit.pausedSince) return false;
  return true;
}

export function dateRange(start: string, end: string) {
  const dates: string[] = [];
  const current = new Date(`${start}T12:00:00Z`);
  const last = new Date(`${end}T12:00:00Z`);
  while (current <= last) {
    dates.push(current.toISOString().slice(0, 10));
    current.setUTCDate(current.getUTCDate() + 1);
  }
  return dates;
}

export function getHabitPeriodStats(
  habits: Habit[],
  sessions: HabitSession[],
  start: string,
  end: string,
) {
  let planned = 0;
  let completed = 0;
  let partial = 0;
  let missed = 0;
  let minutes = 0;
  let quantity = 0;
  let quantitySessions = 0;
  let practiceSessions = 0;
  const dates = dateRange(start, end);

  for (const habit of habits) {
    const relevant = sessions.filter((session) => session.habitId === habit.id && session.date >= start && session.date <= end && isHabitActiveOn(habit, session.date) && (habit.frequency === "weekly_target" || isHabitScheduledOn(habit, session.date)));
    practiceSessions += relevant.filter((session) => session.status !== "missed").length;
    if (habit.frequency === "weekly_target") {
      const weeks = new Set(dates.map(getIsoWeekKey));
      const first = habit.startDate > start ? habit.startDate : start;
      const last = habit.archivedOn && habit.archivedOn < end ? habit.archivedOn : end;
      const eligibleWeeks = new Set(dateRange(first, last).map(getIsoWeekKey));
      for (const week of weeks) {
        const availableDates = dateRange(first, last).filter((date) => getIsoWeekKey(date) === week && !habit.pausePeriods.some((period) => date >= period.pausedOn && (!period.resumedOn || date < period.resumedOn)));
        if (!eligibleWeeks.has(week) || availableDates.length === 0) continue;
        const completeInWeek = relevant.filter((session) => session.status === "completed" && getIsoWeekKey(session.date) === week).length;
        const partialInWeek = relevant.filter((session) => session.status === "partial" && getIsoWeekKey(session.date) === week).length;
        const missedInWeek = relevant.filter((session) => session.status === "missed" && getIsoWeekKey(session.date) === week).length;
        planned += habit.weeklyTarget ?? 0;
        completed += Math.min(completeInWeek, habit.weeklyTarget ?? 0);
        partial += partialInWeek;
        missed += missedInWeek;
      }
      minutes += relevant.filter((session) => session.status !== "missed").reduce((sum, session) => sum + (session.durationMinutes ?? 0), 0);
      const measured = relevant.filter((session) => session.status !== "missed" && session.quantity !== null);
      quantity += measured.reduce((sum, session) => sum + (session.quantity ?? 0), 0);
      quantitySessions += measured.length;
      continue;
    }

    for (const date of dates) {
      if (!isHabitScheduledOn(habit, date)) continue;
      planned += 1;
      const session = relevant.find((record) => record.date === date);
      if (session?.status === "completed") completed += 1;
      else if (session?.status === "partial") partial += 1;
      else if (session?.status === "missed") missed += 1;
    }
    minutes += relevant.filter((session) => session.status !== "missed").reduce((sum, session) => sum + (session.durationMinutes ?? 0), 0);
    const measured = relevant.filter((session) => session.status !== "missed" && session.quantity !== null);
    quantity += measured.reduce((sum, session) => sum + (session.quantity ?? 0), 0);
    quantitySessions += measured.length;
  }

  return {
    planned,
    completed,
    partial,
    missed,
    percent: planned > 0 ? Math.round((completed / planned) * 100) : null,
    minutes,
    quantity,
    quantitySessions,
    practiceSessions,
  };
}

function getIsoWeekKey(date: string) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = String(Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7)).padStart(2, "0");
  return `${d.getUTCFullYear()}-W${week}`;
}

export function getWeekStart(date: string) {
  const result = new Date(`${date}T12:00:00Z`);
  const daysSinceMonday = (result.getUTCDay() + 6) % 7;
  result.setUTCDate(result.getUTCDate() - daysSinceMonday);
  return result.toISOString().slice(0, 10);
}

export function getMonthStart(date: string) {
  return `${date.slice(0, 7)}-01`;
}

export function getHabitStreak(habit: Habit, sessions: HabitSession[], today: string) {
  const records = sessions.filter((session) => session.habitId === habit.id);
  if (habit.frequency === "weekly_target") {
    const weekDates = dateRange(habit.startDate, today);
    const weeks = [...new Set(weekDates.map(getIsoWeekKey))];
    const availableInWeek = (week: string) => weekDates.some((date) => getIsoWeekKey(date) === week && isHabitScheduledOn({ ...habit, frequency: "daily", weekdays: [], weeklyTarget: null }, date));
    const countForWeek = (week: string) => records.filter((session) => session.status === "completed" && isHabitActiveOn(habit, session.date) && getIsoWeekKey(session.date) === week).length;
    const achieved = (week: string) => countForWeek(week) >= (habit.weeklyTarget ?? 1);
    let current = 0;
    for (let index = weeks.length - 1; index >= 0; index -= 1) {
      const week = weeks[index];
      if (!availableInWeek(week)) continue;
      if (week === getIsoWeekKey(today) && !achieved(week)) continue;
      if (!achieved(week)) break;
      current += 1;
    }
    let best = 0;
    let run = 0;
    for (const week of weeks) {
      if (!availableInWeek(week)) continue;
      if (achieved(week)) { run += 1; best = Math.max(best, run); } else run = 0;
    }
    return { current, best, unit: "week" as const };
  }

  const plannedDates = dateRange(habit.startDate, today).filter((date) => isHabitScheduledOn(habit, date));
  const completedDates = new Set(records.filter((session) => session.status === "completed").map((session) => session.date));
  let best = 0;
  let run = 0;
  for (const date of plannedDates) {
    if (completedDates.has(date)) { run += 1; best = Math.max(best, run); } else run = 0;
  }
  let current = 0;
  for (let index = plannedDates.length - 1; index >= 0; index -= 1) {
    const date = plannedDates[index];
    if (date === today && !records.some((session) => session.date === today)) continue;
    if (!completedDates.has(date)) break;
    current += 1;
  }
  return { current, best, unit: "day" as const };
}

export function getPracticeMilestones(habits: Habit[], sessions: HabitSession[], today: string) {
  const habitsById = new Map(habits.map((habit) => [habit.id, habit]));
  const eligibleSessions = sessions.filter((session) => {
    const habit = habitsById.get(session.habitId);
    return habit !== undefined
      && session.date <= today
      && isHabitActiveOn(habit, session.date)
      && (habit.frequency === "weekly_target" || isHabitScheduledOn(habit, session.date));
  });
  const completedSessions = eligibleSessions
    .filter((session) => session.status === "completed")
    .sort((left, right) => left.date.localeCompare(right.date));
  const practiceCounts = new Map<string, number>();

  for (const session of eligibleSessions) {
    if (session.status !== "missed") {
      practiceCounts.set(session.habitId, (practiceCounts.get(session.habitId) ?? 0) + 1);
    }
  }

  const mostPracticedHabit = [...practiceCounts.entries()]
    .map(([habitId, sessionCount]) => {
      const habit = habitsById.get(habitId);
      return habit ? { id: habit.id, name: habit.name, sessionCount } : null;
    })
    .filter((habit): habit is { id: string; name: string; sessionCount: number } => habit !== null)
    .sort((left, right) => right.sessionCount - left.sessionCount || left.name.localeCompare(right.name))[0] ?? null;

  const longestStreak = habits
    .map((habit) => {
      const streak = getHabitStreak(habit, sessions, today);
      return streak.best > 0
        ? { id: habit.id, name: habit.name, count: streak.best, unit: streak.unit }
        : null;
    })
    .filter((streak): streak is { id: string; name: string; count: number; unit: "day" | "week" } => streak !== null)
    .sort((left, right) => right.count - left.count || left.name.localeCompare(right.name))[0] ?? null;

  return {
    firstCompletedOn: completedSessions[0]?.date ?? null,
    mostPracticedHabit,
    longestStreak,
  };
}

