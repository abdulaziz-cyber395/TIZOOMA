import assert from "node:assert/strict";
import test from "node:test";
import {
  getHabitPeriodStats,
  getPracticeMilestones,
  getHabitStreak,
  getWeekStart,
  isHabitScheduledOn,
  localDateInZone,
} from "../src/lib/habits.ts";

const baseHabit = {
  id: "routine-1",
  name: "Practice",
  description: "",
  purpose: "",
  category: "Learning",
  frequency: "daily",
  weekdays: [],
  weeklyTarget: null,
  targetQuantity: null,
  targetUnit: "",
  targetDurationMinutes: null,
  startDate: "2026-12-07",
  timeZone: "Europe/London",
  status: "active",
  pausedSince: null,
  archivedOn: null,
  goalId: null,
  developmentAreaId: null,
  pausePeriods: [],
};

const session = (date, status, more = {}) => ({
  id: `${date}-${status}`,
  habitId: "routine-1",
  date,
  status,
  quantity: null,
  durationMinutes: null,
  note: "",
  ...more,
});

test("daily rates count planned dates and keep partial and missed separate", () => {
  const stats = getHabitPeriodStats([baseHabit], [
    session("2026-12-07", "completed", { durationMinutes: 25 }),
    session("2026-12-08", "partial"),
    session("2026-12-09", "missed"),
  ], "2026-12-07", "2026-12-13");
  assert.deepEqual(
    { planned: stats.planned, completed: stats.completed, partial: stats.partial, missed: stats.missed, percent: stats.percent, minutes: stats.minutes },
    { planned: 7, completed: 1, partial: 1, missed: 1, percent: 14, minutes: 25 },
  );
});

test("selected-day schedules do not penalize unscheduled days", () => {
  const selected = { ...baseHabit, frequency: "selected_days", weekdays: [1, 3] };
  assert.equal(isHabitScheduledOn(selected, "2026-12-10"), false);
  const stats = getHabitPeriodStats([selected], [session("2026-12-09", "completed")], "2026-12-07", "2026-12-13");
  assert.equal(stats.planned, 2);
  assert.equal(stats.completed, 1);
  assert.equal(stats.percent, 50);
});

test("flexible weekly targets count target units, not every weekday", () => {
  const flexible = { ...baseHabit, frequency: "weekly_target", weeklyTarget: 3 };
  const stats = getHabitPeriodStats([flexible], [
    session("2026-12-07", "completed"),
    session("2026-12-09", "completed"),
    session("2026-12-11", "partial"),
  ], "2026-12-07", "2026-12-13");
  assert.equal(stats.planned, 3);
  assert.equal(stats.completed, 2);
  assert.equal(stats.partial, 1);
  assert.equal(stats.percent, 67);
});

test("pause periods exclude paused dates from planning and streak continuity", () => {
  const paused = { ...baseHabit, frequency: "selected_days", weekdays: [1], pausePeriods: [{ pausedOn: "2026-12-07", resumedOn: "2026-12-08" }] };
  const stats = getHabitPeriodStats([paused], [session("2026-12-07", "completed"), session("2026-12-14", "completed")], "2026-12-07", "2026-12-14");
  assert.equal(stats.planned, 1);
  assert.equal(stats.completed, 1);
  const resumed = { ...baseHabit, startDate: "2026-11-23", frequency: "selected_days", weekdays: [1], pausePeriods: [{ pausedOn: "2026-12-07", resumedOn: "2026-12-08" }] };
  const streaks = getHabitStreak(resumed, [session("2026-11-30", "completed"), session("2026-12-14", "completed")], "2026-12-14");
  assert.equal(streaks.current, 2);
  assert.equal(streaks.best, 2);
});

test("timezone and week boundaries use local calendar dates and Monday starts", () => {
  assert.equal(localDateInZone(new Date("2026-12-15T01:00:00Z"), "America/Los_Angeles"), "2026-12-14");
  assert.equal(getWeekStart("2026-12-15"), "2026-12-14");
});

test("personal milestones use only saved sessions on eligible dates", () => {
  const selected = { ...baseHabit, frequency: "selected_days", weekdays: [1, 3] };
  const milestones = getPracticeMilestones([selected], [
    session("2026-12-07", "completed"),
    session("2026-12-08", "completed"),
    session("2026-12-09", "partial"),
    session("2026-12-10", "missed"),
    session("2026-12-14", "completed"),
  ], "2026-12-14");

  assert.equal(milestones.firstCompletedOn, "2026-12-07");
  assert.deepEqual(milestones.mostPracticedHabit, {
    id: selected.id,
    name: selected.name,
    sessionCount: 3,
  });
  assert.deepEqual(milestones.longestStreak, {
    id: selected.id,
    name: selected.name,
    count: 1,
    unit: "day",
  });
});
