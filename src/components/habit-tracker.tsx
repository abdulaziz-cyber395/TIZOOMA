"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Activity, Check, ChevronRight, Circle, Pause, Play, Plus, Sprout } from "lucide-react";
import type { Habit, HabitFrequency, HabitSession, HabitSessionStatus, HabitStatus, HabitTimeOfDay } from "@/lib/habits";
import { dateRange, getHabitPeriodStats, getHabitStreak, getMonthStart, getWeekStart, isHabitScheduledOn, localDateInZone } from "@/lib/habits";
import { createId } from "@/lib/goals";
import {
  createHabitRemote,
  loadDevelopmentRemote,
  loadGoalsRemote,
  loadHabitsRemote,
  recordHabitSessionRemote,
  updateHabitRemote,
  updateHabitStatusRemote,
} from "@/lib/supabase/persistence";

type Details = { note: string; duration: string; quantity: string };
const EMPTY_DETAILS: Details = { note: "", duration: "", quantity: "" };
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const STARTER_TEMPLATES = [
  { id: "reading", name: "Read for a while", category: "Learning", purpose: "Make space for reading", timeOfDay: "Evening" as HabitTimeOfDay },
  { id: "movement", name: "Move my body", category: "Health", purpose: "Support my wellbeing with movement", timeOfDay: "Morning" as HabitTimeOfDay },
  { id: "study", name: "Study a skill", category: "Learning", purpose: "Build a skill through practice", timeOfDay: "Afternoon" as HabitTimeOfDay },
  { id: "reflection", name: "Plan tomorrow", category: "Personal", purpose: "Close the day with intention", timeOfDay: "Evening" as HabitTimeOfDay },
];

function todayFor(habits: Habit[]) {
  const timeZone = habits.find((habit) => habit.status === "active")?.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  try { return localDateInZone(new Date(), timeZone); }
  catch { return localDateInZone(new Date(), "UTC"); }
}

function previousDate(date: string, days: number) {
  const result = new Date(`${date}T12:00:00Z`);
  result.setUTCDate(result.getUTCDate() - days);
  return result.toISOString().slice(0, 10);
}

export function HabitOverview() {
  return <HabitTracker compact />;
}

export function HabitTracker({ compact = false }: { compact?: boolean }) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [sessions, setSessions] = useState<HabitSession[]>([]);
  const [goals, setGoals] = useState<Array<{ id: string; title: string }>>([]);
  const [areas, setAreas] = useState<Array<{ id: string; title: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [details, setDetails] = useState<Record<string, Details>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const today = useMemo(() => todayFor(habits), [habits]);
  const active = habits.filter((habit) => habit.status === "active");
  const paused = habits.filter((habit) => habit.status === "paused");
  const archived = habits.filter((habit) => habit.status === "archived");
  const dueToday = active.filter((habit) => habit.frequency !== "weekly_target" && isHabitScheduledOn(habit, todayFor([habit])));
  const flexibleToday = active.filter((habit) => habit.frequency === "weekly_target" && sessions.filter((session) => session.habitId === habit.id && session.status === "completed" && session.date >= getWeekStart(todayFor([habit])) && session.date <= todayFor([habit])).length < (habit.weeklyTarget ?? 0));
  const weekStart = getWeekStart(today);
  const monthStart = getMonthStart(today);
  const weekStats = getHabitPeriodStats(habits, sessions, weekStart, today);
  const monthStats = getHabitPeriodStats(habits, sessions, monthStart, today);
  const precedingWeekStart = previousDate(weekStart, 7);
  const precedingWeekEnd = previousDate(weekStart, 1);
  const previousWeekStats = getHabitPeriodStats(habits, sessions, precedingWeekStart, precedingWeekEnd);
  const previousMonthEnd = previousDate(monthStart, 1);
  const previousMonthStats = getHabitPeriodStats(habits, sessions, getMonthStart(previousMonthEnd), previousMonthEnd);
  const overallStart = habits.map((habit) => habit.startDate).sort()[0] ?? today;
  const overallStats = getHabitPeriodStats(habits, sessions, overallStart, today);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    const result = await loadHabitsRemote();
    if (!result.ok) {
      setError(result.message);
    } else {
      setHabits(result.data);
      setSessions(result.sessions);
      setError("");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    let mounted = true;
    void loadHabitsRemote().then((result) => {
      if (!mounted) return;
      if (!result.ok) setError(result.message);
      else { setHabits(result.data); setSessions(result.sessions); setError(""); }
      setLoading(false);
    });
    void Promise.all([loadGoalsRemote(), loadDevelopmentRemote()]).then(([goalResult, areaResult]) => {
      if (!mounted) return;
      if (goalResult.ok) setGoals(goalResult.data.map((goal) => ({ id: goal.id, title: goal.title })));
      if (areaResult.ok) setAreas(areaResult.data.map((area) => ({ id: area.id, title: area.title })));
    });
    return () => { mounted = false; };
  }, []);

  async function onSaveHabit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const frequency = String(form.get("frequency")) as HabitFrequency;
    const weekdays = frequency === "selected_days" ? form.getAll("weekdays").map(Number) : [];
    const editing = habits.find((habit) => habit.id === editingId);
    const timeZone = editing?.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
    const targetQuantity = String(form.get("targetQuantity") ?? "").trim();
    const targetDuration = String(form.get("targetDuration") ?? "").trim();
    const draft = {
      id: editing?.id ?? createId(),
      name: String(form.get("name") ?? "").trim(),
      description: String(form.get("description") ?? "").trim(),
      purpose: String(form.get("purpose") ?? "").trim(),
      category: String(form.get("category") ?? "Personal"),
      timeOfDay: String(form.get("timeOfDay") ?? "Any time") as HabitTimeOfDay,
      frequency,
      weekdays,
      weeklyTarget: frequency === "weekly_target" ? Number(form.get("weeklyTarget")) : null,
      targetQuantity: targetQuantity ? Number(targetQuantity) : null,
      targetUnit: String(form.get("targetUnit") ?? "").trim(),
      targetDurationMinutes: targetDuration ? Number(targetDuration) : null,
      startDate: editing?.startDate ?? today,
      timeZone,
      status: editing?.status ?? "active" as HabitStatus,
      pausedSince: editing?.pausedSince ?? null,
      archivedOn: editing?.archivedOn ?? null,
      goalId: String(form.get("goalId") ?? "") || null,
      developmentAreaId: String(form.get("developmentAreaId") ?? "") || null,
      pausePeriods: editing?.pausePeriods ?? [],
    } satisfies Habit;
    if (!draft.name || (frequency === "selected_days" && !weekdays.length)) {
      setError(frequency === "selected_days" && !weekdays.length ? "Choose at least one day." : "Add a name for this routine.");
      return;
    }
    setSaving(true);
    setError("");
    const result = editing ? await updateHabitRemote(draft) : await createHabitRemote(draft);
    setSaving(false);
    if (!result.ok) { setError(result.message); return; }
    setMessage(editing ? "Routine updated." : "Routine saved.");
    setEditingId(null);
    setSelectedTemplate("");
    formElement.reset();
    await refresh();
  }

  async function record(habit: Habit, status: HabitSessionStatus) {
    const current = details[habit.id] ?? EMPTY_DETAILS;
    setSaving(true);
    setError("");
    setMessage("");
    const result = await recordHabitSessionRemote({
      habitId: habit.id,
      date: todayFor([habit]),
      status,
      quantity: current.quantity ? Number(current.quantity) : null,
      durationMinutes: current.duration ? Number(current.duration) : null,
      note: current.note,
    });
    setSaving(false);
    if (!result.ok) { setError(result.message); return; }
    setMessage(`${habit.name}: ${status === "completed" ? "completed" : status === "partial" ? "partial progress recorded" : "marked missed"}.`);
    await refresh();
  }

  async function changeStatus(habit: Habit, status: HabitStatus) {
    setSaving(true);
    setError("");
    const result = await updateHabitStatusRemote(habit.id, status, todayFor([habit]));
    setSaving(false);
    if (!result.ok) { setError(result.message); return; }
    setMessage(status === "paused" ? `${habit.name} paused.` : status === "archived" ? `${habit.name} archived.` : `${habit.name} resumed.`);
    await refresh();
  }

  function renderRoutine(habit: Habit, showCheckIn: boolean) {
    const today = todayFor([habit]);
    const session = sessions.find((item) => item.habitId === habit.id && item.date === today);
    const days = habit.frequency === "daily" ? "Every day" : habit.frequency === "weekly_target" ? `Flexible · ${habit.weeklyTarget} times per week` : habit.weekdays.map((day) => WEEKDAYS[day]).join(", ");
    const weeklyDone = sessions.filter((item) => item.habitId === habit.id && item.status === "completed" && item.date >= getWeekStart(today) && item.date <= today).length;
    const needed = Math.max(0, (habit.weeklyTarget ?? 0) - weeklyDone);
    const displayDateSession = session && session.status !== "missed";
    const rowDetails = details[habit.id] ?? EMPTY_DETAILS;
    return (
      <article className={`habit-row${session?.status === "completed" ? " is-complete" : session?.status === "partial" ? " is-partial" : ""}`} key={habit.id}>
        <div className="habit-mark" aria-hidden="true">{session?.status === "completed" ? <Check size={18} /> : session?.status === "partial" ? <Activity size={17} /> : <Circle size={17} />}</div>
        <div className="habit-main">
          <div className="habit-name-line"><h3>{habit.name}</h3><span className="habit-category">{habit.category} · {habit.timeOfDay}</span></div>
          <p>{habit.purpose || habit.description || days}</p>
          {habit.frequency === "weekly_target" && <span className="habit-week-note">{weeklyDone} of {habit.weeklyTarget} sessions recorded this week{needed ? ` · ${needed} ${needed === 1 ? "session" : "sessions"} to go` : " · target reached"}</span>}
          {habit.status === "active" && (() => { const streak = getHabitStreak(habit, sessions, todayFor([habit])); return streak.best > 0 ? <span className="habit-streak-note">Current {streak.current} · best {streak.best} {streak.unit}{streak.best === 1 ? "" : "s"}</span> : null; })()}
          {showCheckIn && <details className="session-details">
            <summary>Session details <ChevronRight size={14} aria-hidden="true" /></summary>
            <div className="session-fields">
              <label>Note<input value={rowDetails.note} onChange={(event) => setDetails((current) => ({ ...current, [habit.id]: { ...rowDetails, note: event.target.value } }))} placeholder="What did you notice?" /></label>
              <label>Minutes<input type="number" min="0" max="1440" inputMode="numeric" value={rowDetails.duration} onChange={(event) => setDetails((current) => ({ ...current, [habit.id]: { ...rowDetails, duration: event.target.value } }))} placeholder={habit.targetDurationMinutes ? `Target ${habit.targetDurationMinutes}` : "Optional"} /></label>
          <label>{habit.targetUnit || "Amount"}<input type="number" min="0" step="any" value={rowDetails.quantity} onChange={(event) => setDetails((current) => ({ ...current, [habit.id]: { ...rowDetails, quantity: event.target.value } }))} placeholder={habit.targetQuantity !== null ? `Target ${habit.targetQuantity}` : "Optional"} /></label>
            </div>
          </details>}
        </div>
        {showCheckIn ? <div className="habit-actions" aria-label={`Record ${habit.name}`}>
          <button type="button" className={`habit-action-complete${session?.status === "completed" ? " selected" : ""}`} disabled={saving} onClick={() => void record(habit, "completed")} aria-label={`Mark ${habit.name} complete`}>{session?.status === "completed" ? "Done" : "Complete"}</button>
          <button type="button" className={`habit-action-secondary${session?.status === "partial" ? " selected" : ""}`} disabled={saving} onClick={() => void record(habit, "partial")}>{session?.status === "partial" ? "Partial saved" : "Partial"}</button>
          {habit.frequency !== "weekly_target" && <button type="button" className="habit-miss-action" disabled={saving} onClick={() => void record(habit, "missed")}>{session?.status === "missed" ? "Missed" : "Mark missed"}</button>}
        </div> : <div className="habit-row-tools">
          <button type="button" className="habit-tool" onClick={() => { setEditingId(habit.id); document.getElementById("habit-form")?.scrollIntoView({ behavior: "smooth", block: "center" }); }} aria-label={`Edit ${habit.name}`}>Edit</button>
          {habit.status === "active" ? <button type="button" className="habit-tool" disabled={saving} onClick={() => void changeStatus(habit, "paused")} aria-label={`Pause ${habit.name}`}><Pause size={15} />Pause</button> : <button type="button" className="habit-tool" disabled={saving} onClick={() => void changeStatus(habit, "active")} aria-label={`Resume ${habit.name}`}><Play size={15} />Resume</button>}
          {habit.status !== "archived" && <button type="button" className="habit-tool" disabled={saving} onClick={() => void changeStatus(habit, "archived")}>Archive</button>}
        </div>}
        {displayDateSession && <span className="habit-recorded-label">{session.status === "completed" ? "Recorded today" : "Progress recorded"}</span>}
      </article>
    );
  }

  const previousComparison = previousWeekStats.planned > 0 && weekStats.planned > 0 && weekStats.percent !== null && previousWeekStats.percent !== null
    ? weekStats.percent - previousWeekStats.percent
    : null;
  const weekDates = dateRange(previousDate(today, 6), today);
  const chart = weekDates.map((date) => {
    let planned = 0;
    let completed = 0;
    for (const habit of active) {
      if (habit.frequency === "weekly_target") continue;
      if (!isHabitScheduledOn(habit, date)) continue;
      planned += 1;
      if (sessions.some((session) => session.habitId === habit.id && session.date === date && session.status === "completed")) completed += 1;
    }
    return { date, planned, completed, label: new Intl.DateTimeFormat(undefined, { weekday: "short", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`)) };
  });

  if (compact) {
    const checkedCount = dueToday.filter((habit) => sessions.some((session) => session.habitId === habit.id && session.date === todayFor([habit]) && session.status === "completed")).length;
    return <section className="today-habits-panel" aria-labelledby="today-routines-title">
      <div className="routine-section-heading"><div><p className="card-kicker">Your plan · {today}</p><h2 id="today-routines-title">Today’s habits</h2></div><span>{checkedCount} of {dueToday.length} completed</span></div>
      {(error || message) && <p className={`routine-feedback${error ? " is-error" : ""}`} role={error ? "alert" : "status"}>{error || message}</p>}
      {loading ? <p className="habit-empty-copy">Loading your habits…</p> : error ? <button className="habit-action-secondary" type="button" onClick={() => void refresh()} disabled={loading}>Try again</button> : active.length === 0 ? <div className="habit-empty"><Sprout size={20} /><h3>Start with one practice</h3><p>Create a habit that supports what matters to you, at a pace that fits.</p><Link href="/habits">Create a habit <ChevronRight size={15} /></Link></div> : <>
        {dueToday.length > 0 ? <div className="daily-routine-list">{dueToday.map((habit) => renderRoutine(habit, true))}</div> : <div className="habit-empty"><Sprout size={20} /><h3>A day without a scheduled habit</h3><p>Rest and unscheduled days are not counted as missed.</p></div>}
        {flexibleToday.length > 0 && <section className="flexible-routines"><div className="routine-section-heading"><div><p className="card-kicker">Choose any day this week</p><h2>Flexible weekly targets</h2></div></div><div className="daily-routine-list">{flexibleToday.map((habit) => renderRoutine(habit, true))}</div></section>}
        {paused.length > 0 && <details className="paused-routines"><summary>Paused habits <span>{paused.length}</span></summary><div className="daily-routine-list">{paused.map((habit) => renderRoutine(habit, false))}</div></details>}
      </>}
    </section>;
  }

  const editingHabit = habits.find((habit) => habit.id === editingId);
  const selectedWeekdays = editingHabit?.weekdays ?? [];
  if (error && !loading) {
    return <div className="routines-page">
      <header className="routines-header"><div><p className="eyebrow">Practice, notice, adjust</p><h1>My Habits</h1><p>Your private practice and performance belong in one place.</p></div></header>
      <div className="routine-load-error" role="alert"><h2>Your routine data is unavailable</h2><p>{error} No completion rates or practice history are being shown until saved data can be loaded.</p><button type="button" className="habit-action-complete" onClick={() => void refresh()} disabled={loading}>{loading ? "Retrying…" : "Try again"}</button></div>
    </div>;
  }
  return <div className="routines-page">
    <header className="routines-header">
      <div><p className="eyebrow">Build a rhythm that fits</p><h1>My Habits</h1><p>Set a schedule, record progress, and adjust your habits as life changes.</p></div>
      <a className="routine-journal-link" href="/journal">Reflect on a session <ChevronRight size={16} /></a>
    </header>
    {(error || message) && <div className={error ? "routine-feedback is-error" : "routine-feedback"} role={error ? "alert" : "status"}>{error || message}</div>}
    <div className="routine-summary-grid" aria-label="Performance summary">
      <section className="routine-stat"><span>This week</span><strong>{loading ? "…" : weekStats.percent === null ? "—" : `${weekStats.percent}%`}</strong><p>{loading ? "Loading saved activity…" : weekStats.planned ? `${weekStats.completed} of ${weekStats.planned} planned sessions completed${weekStats.partial ? ` · ${weekStats.partial} partial` : ""}` : "No scheduled sessions yet"}</p>{!loading && previousComparison !== null && <small>{previousComparison > 0 ? `↑ ${previousComparison} points` : previousComparison < 0 ? `↓ ${Math.abs(previousComparison)} points` : "Same as"} last week</small>}</section>
      <section className="routine-stat"><span>This month</span><strong>{loading ? "…" : monthStats.percent === null ? "—" : `${monthStats.percent}%`}</strong><p>{loading ? "Loading saved activity…" : monthStats.planned ? `${monthStats.completed} of ${monthStats.planned} planned sessions completed${monthStats.partial ? ` · ${monthStats.partial} partial` : ""}` : "No scheduled sessions yet"}</p>{!loading && <small>{monthStats.planned && previousMonthStats.planned ? `${monthStats.practiceSessions} sessions this month vs ${previousMonthStats.practiceSessions} last month${monthStats.minutes ? ` · ${monthStats.minutes} min` : ""}` : monthStats.minutes ? `${monthStats.minutes} minutes recorded` : "Only saved activity is counted"}</small>}</section>
      <section className="routine-stat"><span>Overall consistency</span><strong>{loading ? "…" : overallStats.percent === null ? "—" : `${overallStats.percent}%`}</strong><p>{loading ? "Loading saved activity…" : overallStats.planned ? `${overallStats.completed} of ${overallStats.planned} planned sessions since your first routine` : "No scheduled sessions yet"}</p>{!loading && <small>{overallStats.practiceSessions} practice sessions recorded across that timeframe</small>}</section>
      <section className="routine-stat routine-stat-highlight"><span>Active routines</span><strong>{loading ? "…" : active.length}</strong><p>{loading ? "Loading saved routines…" : dueToday.length ? `${dueToday.length} planned today, across your active routines` : "Nothing scheduled today — rest days are part of a routine"}</p>{!loading && <small>Unscheduled days are not counted as missed.</small>}</section>
    </div>
    <p className="routine-method-note">Consistency is completed planned sessions ÷ planned sessions. Partial records are listed separately; unscheduled and paused days are excluded. Weeks start Monday and dates use each routine’s saved timezone.</p>

    <div className="routine-layout">
      <section className="routine-daily" aria-labelledby="daily-plan-title">
        <div className="routine-section-heading"><div><p className="card-kicker">{new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date(`${today}T12:00:00Z`))}</p><h2 id="daily-plan-title">Today’s plan</h2></div><span className="today-completion">{dueToday.filter((habit) => sessions.some((session) => session.habitId === habit.id && session.date === todayFor([habit]) && session.status === "completed")).length} of {dueToday.length} complete</span></div>
        {loading ? <p className="habit-empty-copy">Loading your routines…</p> : <>
          {dueToday.length ? <div className="daily-routine-list">{dueToday.map((habit) => renderRoutine(habit, true))}</div> : <div className="habit-empty"><Sprout size={22} /><h3>{active.length ? "A clear day" : "Start with one meaningful practice"}</h3><p>{active.length ? "Nothing is scheduled for today. Rest days are not missed days." : "Create a routine that supports something you care about. Keep the first step realistic."}</p></div>}
          {flexibleToday.length > 0 && <section className="flexible-routines"><div className="routine-section-heading"><div><p className="card-kicker">Choose any day this week</p><h2>Flexible weekly targets</h2></div></div><div className="daily-routine-list">{flexibleToday.map((habit) => renderRoutine(habit, true))}</div></section>}
        </>}
        {paused.length > 0 && <details className="paused-routines"><summary>Paused routines <span>{paused.length}</span></summary><div className="daily-routine-list">{paused.map((habit) => renderRoutine(habit, false))}</div></details>}
      </section>

      <aside className="routine-side-column">
        <section className="routine-chart-panel" aria-labelledby="trend-title">
          <div><p className="card-kicker">A week at a glance</p><h2 id="trend-title">Planned sessions completed</h2></div>
          {chart.some((day) => day.planned) ? <div className="routine-chart" role="img" aria-label={chart.map((day) => `${day.label}: ${day.completed} of ${day.planned} planned`).join("; ")}>
            {chart.map((day) => <div className="routine-chart-day" key={day.date}><div className="routine-chart-track"><span className={day.planned && day.completed === day.planned ? "is-full" : ""} style={{ height: `${day.planned ? Math.max(8, Math.round(day.completed / day.planned * 100)) : 0}%` }} /></div><span>{day.label.slice(0, 1)}</span></div>)}
          </div> : <p className="habit-empty-copy">{loading ? "Loading saved activity…" : "Your weekly trend will appear once you have scheduled routines."}</p>}
          <p className="routine-chart-note">Bars show completed sessions against that day’s scheduled sessions. Flexible weekly targets are summarized above.</p>
        </section>

        <section className="routine-insight" aria-live="polite">
          <span className="routine-insight-icon"><Sprout size={19} /></span>
          <div><p className="card-kicker">A useful read</p><h2>{loading ? "Checking your saved performance" : weekStats.planned === 0 ? "Begin with a plan that fits" : weekStats.percent === 100 ? "You followed through on your plan" : weekStats.percent !== null && previousComparison !== null && previousComparison > 0 ? "Your consistency is improving" : weekStats.percent !== null && weekStats.percent >= 75 ? "You’re showing steady follow-through" : "Adjust the plan, not your worth"}</h2>
            <p>{loading ? "Insights are based on your actual saved sessions." : weekStats.planned === 0 ? "Choose days and a target that feel realistic for your current week." : weekStats.percent === 100 ? `${weekStats.completed} of ${weekStats.planned} planned sessions completed this week. Keep the rhythm comfortable.` : previousComparison !== null && previousComparison > 0 ? `Your completion rate is up ${previousComparison} points from last week, based on saved sessions.` : weekStats.percent !== null && weekStats.percent >= 75 ? `${weekStats.completed} of ${weekStats.planned} planned sessions completed. That consistency is worth noticing.` : `${weekStats.completed} of ${weekStats.planned} planned sessions completed so far. Consider whether this target fits your schedule.`}</p></div>
        </section>

        <section className="routine-list-panel" aria-labelledby="active-routines-title">
          <div className="routine-section-heading"><div><p className="card-kicker">Your practices</p><h2 id="active-routines-title">Active routines</h2></div><span>{active.length}</span></div>
          {active.length ? active.map((habit) => renderRoutine(habit, false)) : <p className="habit-empty-copy">{loading ? "Loading saved routines…" : "Your active routines will appear here."}</p>}
          {archived.length > 0 && <details className="paused-routines"><summary>Archived <span>{archived.length}</span></summary>{archived.map((habit) => renderRoutine(habit, false))}</details>}
        </section>
      </aside>
    </div>

    <details className="routine-form-wrap" id="habit-form" open={editingId !== null}>
      <summary className="routine-form-toggle"><span><Plus size={18} />{editingId ? "Edit routine" : "Create a routine"}</span><span className="routine-form-caption">Small and repeatable is a good place to begin</span></summary>
      <form key={editingId ?? selectedTemplate ?? "new"} className="routine-form" onSubmit={(event) => void onSaveHabit(event)}>
        {!editingHabit && <label className="routine-template-picker">Start with a simple template<select value={selectedTemplate} onChange={(event) => setSelectedTemplate(event.target.value)}><option value="">Blank habit</option>{STARTER_TEMPLATES.map((template) => <option key={template.id} value={template.id}>{template.name}</option>)}</select><span className="routine-label-hint">Templates only prefill the form; nothing is saved until you choose Save.</span></label>}
        <div className="routine-form-grid">
          <label>Name<input name="name" required maxLength={100} defaultValue={editingHabit?.name ?? STARTER_TEMPLATES.find((item) => item.id === selectedTemplate)?.name ?? ""} placeholder="e.g. Practise speaking" /></label>
          <label>Category<input name="category" list="habit-categories" maxLength={40} defaultValue={editingHabit?.category ?? STARTER_TEMPLATES.find((item) => item.id === selectedTemplate)?.category ?? "Personal"} placeholder="e.g. Learning" /><datalist id="habit-categories"><option value="Personal" /><option value="Learning" /><option value="Health" /><option value="Faith" /><option value="Creativity" /><option value="Relationships" /><option value="Work" /></datalist></label>
          <label>Time of day<select name="timeOfDay" defaultValue={editingHabit?.timeOfDay ?? STARTER_TEMPLATES.find((item) => item.id === selectedTemplate)?.timeOfDay ?? "Any time"}><option>Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
          <label className="routine-field-wide">Why does this matter to you?<input name="purpose" maxLength={240} defaultValue={editingHabit?.purpose ?? ""} placeholder="A personal reason, not a performance target" /></label>
          <label className="routine-field-wide">Description<textarea name="description" rows={2} maxLength={500} defaultValue={editingHabit?.description ?? ""} placeholder="What does showing up look like?" /></label>
          <label>Frequency<select name="frequency" defaultValue={editingHabit?.frequency ?? "daily"}><option value="daily">Daily</option><option value="selected_days">Selected days</option><option value="weekly_target">Weekly target</option></select></label>
          <label>Weekly target <span className="routine-label-hint">used for weekly target frequency</span><input name="weeklyTarget" type="number" min="1" max="7" defaultValue={editingHabit?.weeklyTarget ?? 3} /></label>
          <fieldset className="routine-field-wide"><legend>Days of the week <span className="routine-label-hint">used for selected days</span></legend><div className="weekday-picker">{WEEKDAYS.map((day, index) => <label key={day}><input type="checkbox" name="weekdays" value={index} defaultChecked={selectedWeekdays.includes(index)} /><span>{day}</span></label>)}</div></fieldset>
          <label>Target duration (minutes)<input name="targetDuration" type="number" min="1" max="1440" defaultValue={editingHabit?.targetDurationMinutes ?? ""} placeholder="Optional" /></label>
          <div className="routine-quantity-fields"><label>Target amount<input name="targetQuantity" type="number" min="0.01" step="any" defaultValue={editingHabit?.targetQuantity ?? ""} placeholder="Optional" /></label><label>Unit<input name="targetUnit" maxLength={30} defaultValue={editingHabit?.targetUnit ?? ""} placeholder="pages, minutes…" /></label></div>
          <label>Connect to a goal<select name="goalId" defaultValue={editingHabit?.goalId ?? ""}><option value="">No goal</option>{goals.map((goal) => <option key={goal.id} value={goal.id}>{goal.title}</option>)}</select></label>
          <label>Connect to development<select name="developmentAreaId" defaultValue={editingHabit?.developmentAreaId ?? ""}><option value="">No development area</option>{areas.map((area) => <option key={area.id} value={area.id}>{area.title}</option>)}</select></label>
        </div>
        <div className="routine-form-actions"><p>Saved securely to your account. Your device timezone is used for daily and weekly boundaries.</p><button type="button" className="habit-tool" onClick={() => { setEditingId(null); setSelectedTemplate(""); }}>Cancel</button><button className="habit-action-complete" type="submit" disabled={saving}>{saving ? "Saving…" : editingId ? "Save changes" : "Save habit"}</button></div>
      </form>
    </details>
  </div>;
}
