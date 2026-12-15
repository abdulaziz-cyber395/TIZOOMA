export type JournalEntry = {
  id: string;
  title: string;
  body: string;
  date: string;
  updatedAt: string;
};

export type WeeklyReflection = {
  movedForward: string;
  difficult: string;
  learned: string;
  change: string;
  updatedAt: string;
};

export const JOURNAL_STORAGE_KEY = "tizooma.journal.v1";
export const WEEKLY_REFLECTION_STORAGE_KEY = "tizooma.weekly-reflection.v1";

export function createJournalId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function loadJournalEntries(): JournalEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(JOURNAL_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as JournalEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveJournalEntries(entries: JournalEntry[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(entries));
  window.dispatchEvent(new CustomEvent("tizooma:journal-updated"));
}

export function loadWeeklyReflection(): WeeklyReflection {
  if (typeof window === "undefined") {
    return { movedForward: "", difficult: "", learned: "", change: "", updatedAt: "" };
  }
  try {
    const stored = window.localStorage.getItem(WEEKLY_REFLECTION_STORAGE_KEY);
    return stored
      ? (JSON.parse(stored) as WeeklyReflection)
      : { movedForward: "", difficult: "", learned: "", change: "", updatedAt: "" };
  } catch {
    return { movedForward: "", difficult: "", learned: "", change: "", updatedAt: "" };
  }
}

export function saveWeeklyReflection(reflection: WeeklyReflection) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(WEEKLY_REFLECTION_STORAGE_KEY, JSON.stringify(reflection));
  window.dispatchEvent(new CustomEvent("tizooma:reflection-updated"));
}
