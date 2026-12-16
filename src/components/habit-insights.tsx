"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getHabitPeriodStats, getMonthStart, getPracticeMilestones, getWeekStart, isHabitActiveOn, isHabitScheduledOn, localDateInZone, type Habit, type HabitSession, type HabitSessionStatus } from "@/lib/habits";
import { loadHabitsRemote, recordHabitSessionRemote } from "@/lib/supabase/persistence";

function addDays(date: string, amount: number) {
  const value = new Date(`${date}T12:00:00Z`);
  value.setUTCDate(value.getUTCDate() + amount);
  return value.toISOString().slice(0, 10);
}

function shiftMonth(date: string, amount: number) {
  const value = new Date(`${date.slice(0, 7)}-01T12:00:00Z`);
  value.setUTCMonth(value.getUTCMonth() + amount);
  return value.toISOString().slice(0, 10);
}

function formatDate(date: string, options: Intl.DateTimeFormatOptions = { month: "long", day: "numeric", year: "numeric" }) {
  return new Intl.DateTimeFormat(undefined, { ...options, timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

function useHabitData() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [sessions, setSessions] = useState<HabitSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    setLoading(true);
    const result = await loadHabitsRemote();
    if (result.ok) { setHabits(result.data); setSessions(result.sessions); setError(""); }
    else setError(result.message);
    setLoading(false);
  }, []);
  useEffect(() => {
    let mounted = true;
    void loadHabitsRemote().then((result) => {
      if (!mounted) return;
      if (result.ok) { setHabits(result.data); setSessions(result.sessions); setError(""); }
      else setError(result.message);
      setLoading(false);
    });
    return () => { mounted = false; };
  }, []);
  const today = useMemo(() => {
    const zone = habits.find((habit) => habit.status === "active")?.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
    try { return localDateInZone(new Date(), zone); } catch { return localDateInZone(new Date(), "UTC"); }
  }, [habits]);
  return { habits, sessions, loading, error, refresh, today };
}

export function HabitCalendar() {
  const { habits, sessions, loading, error, refresh, today } = useHabitData();
  const [month, setMonth] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const initialMonth = month || getMonthStart(today);
  const first = new Date(`${initialMonth}T12:00:00Z`);
  const weekdayOffset = (first.getUTCDay() + 6) % 7;
  const gridStart = addDays(initialMonth, -weekdayOffset);
  const days = Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
  const chosen = selectedDate || today;
  const daySessions = sessions.filter((session) => session.date === chosen);
  const dayHabits = chosen <= today ? habits.filter((habit) => isHabitActiveOn(habit, chosen) && (habit.frequency === "weekly_target" || isHabitScheduledOn(habit, chosen))) : [];

  async function save(habit: Habit, status: HabitSessionStatus) {
    setSaving(true); setFeedback("");
    const result = await recordHabitSessionRemote({ habitId: habit.id, date: chosen, status, quantity: null, durationMinutes: null, note: "" });
    setSaving(false);
    if (!result.ok) { setFeedback(result.message); return; }
    setFeedback(`${habit.name} updated for ${formatDate(chosen)}.`);
    await refresh();
  }

  return <div className="insights-page">
    <header className="insights-header"><p className="eyebrow">Your activity, day by day</p><h1>Calendar</h1><p>Only saved completions and progress appear here. Choose a day to review or update a scheduled record.</p></header>
    {error ? <div className="routine-load-error" role="alert"><h2>Calendar data is unavailable</h2><p>{error}</p><button className="habit-action-secondary" type="button" onClick={() => void refresh()}>Try again</button></div> : <div className="calendar-layout">
      <section className="calendar-panel" aria-label="Habit calendar">
        <div className="calendar-toolbar"><button type="button" className="calendar-month-button" aria-label="Previous month" onClick={() => setMonth(shiftMonth(initialMonth, -1))}><ChevronLeft size={19} /></button><h2>{formatDate(initialMonth, { month: "long", year: "numeric" })}</h2><button type="button" className="calendar-month-button" aria-label="Next month" disabled={initialMonth >= getMonthStart(today)} onClick={() => setMonth(shiftMonth(initialMonth, 1))}><ChevronRight size={19} /></button></div>
        <div className="calendar-grid calendar-weekdays" aria-hidden="true">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span key={day}>{day}</span>)}</div>
        <div className="calendar-grid" aria-label="Select a date">
          {days.map((date) => {
            const records = sessions.filter((session) => session.date === date);
            const completed = records.filter((session) => session.status === "completed").length;
            const partial = records.filter((session) => session.status === "partial").length;
            const isCurrentMonth = date.slice(0, 7) === initialMonth.slice(0, 7);
            return <button type="button" key={date} aria-pressed={date === chosen} aria-label={`${formatDate(date)}${records.length ? `, ${completed} completed, ${partial} partial` : ", no saved activity"}`} className={`calendar-day${isCurrentMonth ? "" : " is-outside"}${date === chosen ? " is-selected" : ""}${date === today ? " is-today" : ""}`} onClick={() => { setSelectedDate(date); if (!isCurrentMonth) setMonth(getMonthStart(date)); }}>
              <span>{Number(date.slice(-2))}</span>{records.length > 0 && <span className="calendar-day-markers" aria-hidden="true"><i className={completed ? "has-completed" : ""} /><i className={partial ? "has-partial" : ""} /><small>{records.length}</small></span>}
            </button>;
          })}
        </div>
        <div className="calendar-legend"><span><i className="has-completed" />Completed</span><span><i className="has-partial" />Partial progress</span><span>Empty dates have no saved record</span></div>
      </section>
      <section className="calendar-day-panel" aria-labelledby="selected-date-title">
        <div className="routine-section-heading"><div><p className="card-kicker">Selected day</p><h2 id="selected-date-title">{formatDate(chosen)}</h2></div>{chosen === today && <span>Today</span>}</div>
        {feedback && <p className="routine-feedback" role="status">{feedback}</p>}
        {loading ? <p className="habit-empty-copy">Loading saved activity…</p> : dayHabits.length === 0 ? <div className="habit-empty"><h3>No habit scheduled</h3><p>This day is outside your saved schedules, paused period, or routine dates.</p></div> : <div className="calendar-record-list">{dayHabits.map((habit) => {
          const session = daySessions.find((record) => record.habitId === habit.id);
          return <article className="calendar-record" key={habit.id}><div><h3>{habit.name}</h3><p>{session ? `${session.status === "completed" ? "Completed" : session.status === "partial" ? "Partial progress" : "Marked missed"}${session.durationMinutes ? ` · ${session.durationMinutes} min` : ""}${session.quantity !== null ? ` · ${session.quantity} ${habit.targetUnit}` : ""}` : habit.frequency === "weekly_target" ? "Flexible weekly target" : "No record saved"}</p>{session?.note && <p>{session.note}</p>}</div><div className="calendar-record-actions"><button type="button" disabled={saving} aria-pressed={session?.status === "completed"} onClick={() => void save(habit, "completed")}>Done</button><button type="button" disabled={saving} aria-pressed={session?.status === "partial"} onClick={() => void save(habit, "partial")}>Partial</button>{habit.frequency !== "weekly_target" && <button type="button" disabled={saving} aria-pressed={session?.status === "missed"} onClick={() => void save(habit, "missed")}>Missed</button>}</div></article>;
        })}</div>}
      </section>
    </div>}
  </div>;
}

function StatCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <article className="routine-stat"><span>{label}</span><strong>{value}</strong><p>{detail}</p></article>;
}

export function HabitStatistics() {
  const { habits, sessions, loading, error, refresh, today } = useHabitData();
  const weekStart = getWeekStart(today);
  const monthStart = getMonthStart(today);
  const previousWeekStart = addDays(weekStart, -7);
  const previousWeekEnd = addDays(today, -7);
  const previousMonthEnd = addDays(monthStart, -1);
  const monthElapsedDays = Number(today.slice(-2)) - 1;
  const previousMonthComparableEnd = addDays(getMonthStart(previousMonthEnd), Math.min(monthElapsedDays, new Date(Date.UTC(Number(previousMonthEnd.slice(0, 4)), Number(previousMonthEnd.slice(5, 7)), 0)).getUTCDate() - 1));
  const dailyHabits = habits.filter((habit) => habit.frequency !== "weekly_target");
  const dayStats = getHabitPeriodStats(dailyHabits, sessions, today, today);
  const weekStats = getHabitPeriodStats(habits, sessions, weekStart, today);
  const previousWeek = getHabitPeriodStats(habits, sessions, previousWeekStart, previousWeekEnd);
  const monthStats = getHabitPeriodStats(habits, sessions, monthStart, today);
  const previousMonth = getHabitPeriodStats(habits, sessions, getMonthStart(previousMonthEnd), previousMonthComparableEnd);
  const weekDelta = weekStats.planned && previousWeek.planned ? (weekStats.percent ?? 0) - (previousWeek.percent ?? 0) : null;
  const monthDelta = monthStats.planned && previousMonth.planned ? (monthStats.percent ?? 0) - (previousMonth.percent ?? 0) : null;
  const weeks = Array.from({ length: 8 }, (_, index) => {
    const start = addDays(weekStart, (index - 7) * 7);
    const end = index === 7 ? today : addDays(start, 6);
    const stats = getHabitPeriodStats(habits, sessions, start, end);
    return { start, stats };
  });
  const habitWeekStats = habits.map((habit) => ({ habit, stats: getHabitPeriodStats([habit], sessions, weekStart, today) })).filter(({ stats }) => stats.planned > 0);
  const bestHabit = [...habitWeekStats].sort((a, b) => (b.stats.percent ?? 0) - (a.stats.percent ?? 0) || b.stats.completed - a.stats.completed)[0];
  const lowestHabit = [...habitWeekStats].sort((a, b) => (a.stats.percent ?? 0) - (b.stats.percent ?? 0) || a.stats.completed - b.stats.completed)[0];
  const milestones = getPracticeMilestones(habits, sessions, today);
  const hasAnyData = habits.length > 0;

  return <div className="insights-page">
    <header className="insights-header"><p className="eyebrow">Clear numbers, honest context</p><h1>Statistics</h1><p>Completion is completed planned sessions divided by planned sessions. Partial progress is reported separately; unscheduled and paused days are excluded.</p></header>
    {error ? <div className="routine-load-error" role="alert"><h2>Statistics are unavailable</h2><p>{error}</p><button className="habit-action-secondary" type="button" onClick={() => void refresh()}>Try again</button></div> : loading ? <p className="habit-empty-copy">Loading saved activity…</p> : !hasAnyData ? <div className="habit-empty insights-empty"><h2>Your statistics will grow from your records</h2><p>No activity has been saved yet. Record a habit when it fits; no estimates or sample data are shown.</p></div> : <>
      {sessions.length === 0 && <p className="routine-method-note">No completion records have been saved yet. Percentages below are calculated from your saved schedules and recorded activity only.</p>}
      <div className="routine-summary-grid insights-summary" aria-label="Daily, weekly and monthly summaries">
        <StatCard label="Today" value={dayStats.planned ? `${dayStats.percent}%` : "—"} detail={dayStats.planned ? `${dayStats.completed} of ${dayStats.planned} scheduled habits completed${dayStats.partial ? ` · ${dayStats.partial} partial` : ""}${sessions.filter((session) => session.date === today && session.status !== "missed" && habits.find((habit) => habit.id === session.habitId)?.frequency === "weekly_target").length ? " · flexible sessions recorded separately" : ""}` : "No scheduled sessions today; weekly targets are counted by week"} />
        <StatCard label="This week · Monday to today" value={weekStats.planned ? `${weekStats.percent}%` : "—"} detail={weekStats.planned ? `${weekStats.completed}/${weekStats.planned} completed · ${weekStats.partial} partial · ${weekStats.missed} missed` : "No planned sessions this week"} />
        <StatCard label="This month to date" value={monthStats.planned ? `${monthStats.percent}%` : "—"} detail={monthStats.planned ? `${monthStats.completed}/${monthStats.planned} completed · ${monthStats.practiceSessions} sessions recorded` : "No planned sessions this month"} />
      </div>
      <section className="routine-chart-panel stats-chart-panel"><div className="routine-section-heading"><div><p className="card-kicker">Eight-week view</p><h2>Completed planned sessions</h2></div></div>
        <div className="stats-bars" role="img" aria-label={weeks.map(({ start, stats }) => `${formatDate(start, { month: "short", day: "numeric" })}: ${stats.completed} of ${stats.planned} planned`).join("; ")}>
          {weeks.map(({ start, stats }) => <div className="stats-bar-column" key={start}><span className="stats-bar-value">{stats.planned ? `${stats.percent}%` : "—"}</span><div className="stats-bar-track"><i style={{ height: `${stats.percent ?? 0}%` }} /></div><span className="stats-bar-label">{formatDate(start, { month: "short", day: "numeric" })}</span></div>)}
        </div><p className="routine-chart-note">Each bar uses that week&apos;s recorded completion rate. The current week runs Monday through today; empty schedules are not plotted as zero.</p>
      </section>
      <section className="weekly-review-panel" aria-labelledby="weekly-review-title">
        <header><p className="card-kicker">Weekly report · {formatDate(weekStart, { month: "short", day: "numeric" })}–{formatDate(today, { month: "short", day: "numeric" })}</p><h2 id="weekly-review-title">A review of your week</h2><p>{weekStats.planned ? `You completed ${weekStats.completed} of ${weekStats.planned} planned sessions${weekDelta === null ? "." : weekDelta > 0 ? `, up ${weekDelta} percentage points from the same days last week.` : weekDelta < 0 ? `, down ${Math.abs(weekDelta)} percentage points from the same days last week.` : ", unchanged from the same days last week."}` : "No sessions were scheduled this week, so there is no weekly completion rate to compare."}</p></header>
        {habitWeekStats.length > 0 && <div className="weekly-review-highlights">
          <article><span>Highest recorded rate</span><strong>{bestHabit?.habit.name}</strong><p>{bestHabit?.stats.completed} of {bestHabit?.stats.planned} planned · {bestHabit?.stats.percent}%</p></article>
          <article><span>Lowest recorded rate</span><strong>{lowestHabit?.habit.name}</strong><p>{lowestHabit?.stats.completed} of {lowestHabit?.stats.planned} planned · {lowestHabit?.stats.percent}%</p></article>
        </div>}
        {habitWeekStats.length === 0 && <p className="routine-chart-note">Add a schedule to see per-habit performance for the week.</p>}
      </section>
      <section className="weekly-review-panel" aria-labelledby="personal-milestones-title">
        <header><p className="card-kicker">From your saved history</p><h2 id="personal-milestones-title">Personal milestones</h2><p>Factual moments from your practice, without badges or rankings.</p></header>
        {milestones.firstCompletedOn ? <div className="weekly-review-highlights">
          <article><span>First completed session</span><strong>{formatDate(milestones.firstCompletedOn)}</strong><p>Based on your saved check-ins.</p></article>
          {milestones.mostPracticedHabit && <article><span>Most practiced</span><strong>{milestones.mostPracticedHabit.name}</strong><p>{milestones.mostPracticedHabit.sessionCount} completed or partial sessions recorded.</p></article>}
          {milestones.longestStreak && <article><span>Longest completed streak</span><strong>{milestones.longestStreak.count} {milestones.longestStreak.unit}{milestones.longestStreak.count === 1 ? "" : "s"}</strong><p>{milestones.longestStreak.name} · scheduled sessions only.</p></article>}
        </div> : <p className="routine-chart-note">Your first completed-session milestone will appear here when you have saved activity.</p>}
      </section>
      {habitWeekStats.length > 0 && <section className="habit-breakdown-panel" aria-labelledby="habit-breakdown-title"><div className="routine-section-heading"><div><p className="card-kicker">Monday to today</p><h2 id="habit-breakdown-title">Habit-by-habit performance</h2></div></div>
        <div className="habit-breakdown-list">{habitWeekStats.map(({ habit, stats }) => <article className="habit-breakdown-row" key={habit.id}><div><h3>{habit.name}</h3><p>{habit.category} · {habit.timeOfDay}</p></div><div className="habit-breakdown-bar" role="img" aria-label={`${stats.percent}% completed`}><i style={{ width: `${stats.percent}%` }} /></div><strong>{stats.completed}/{stats.planned}</strong><span>{stats.percent}%</span><small>{stats.partial} partial · {stats.missed} missed</small></article>)}</div>
      </section>}
      <div className="routine-summary-grid insights-comparisons">
        <StatCard label="Week over week" value={weekDelta === null ? "Not enough data" : `${weekDelta > 0 ? "+" : ""}${weekDelta} points`} detail={weekDelta === null ? "Both comparable weeks need planned sessions." : `${weekStats.percent}% Monday–today vs ${previousWeek.percent}% for the same days last week.`} />
        <StatCard label="Month over month" value={monthDelta === null ? "Not enough data" : `${monthDelta > 0 ? "+" : ""}${monthDelta} points`} detail={monthDelta === null ? "Both comparable periods need planned sessions." : `${monthStats.percent}% this month-to-date vs ${previousMonth.percent}% for the same dates last month.`} />
      </div>
      <p className="routine-method-note">Comparisons are percentage-point differences—not relative percentage growth—and are shown only when both periods contain planned sessions. Flexible weekly targets are measured against the weekly target, not against every day.</p>
    </>}
  </div>;
}
