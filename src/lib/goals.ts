export type GoalStatus = "active" | "paused" | "completed" | "archived";

export type GoalMilestone = {
  id: string;
  title: string;
  dueDate: string;
  notes: string;
  completed: boolean;
};

export type PersonalGoal = {
  id: string;
  title: string;
  reason: string;
  desiredOutcome: string;
  timeframe: string;
  status: GoalStatus;
  nextAction: string;
  milestones: GoalMilestone[];
  updatedAt: string;
};

export const GOALS_STORAGE_KEY = "tizooma.goals.v1";

export function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function emptyGoal(): PersonalGoal {
  return {
    id: createId(),
    title: "",
    reason: "",
    desiredOutcome: "",
    timeframe: "",
    status: "active",
    nextAction: "",
    milestones: [],
    updatedAt: new Date().toISOString(),
  };
}

export function loadGoals(): PersonalGoal[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const stored = window.localStorage.getItem(GOALS_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as PersonalGoal[]) : [];
  } catch {
    return [];
  }
}

export function saveGoals(goals: PersonalGoal[]) {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(goals));
  window.dispatchEvent(new CustomEvent("tizooma:goals-updated"));
}
