export type ChallengeStatus =
  | "open"
  | "exploring"
  | "action planned"
  | "reviewing"
  | "resolved"
  | "ongoing"
  | "archived";

export type PersonalChallenge = {
  id: string;
  title: string;
  context: string;
  contributingFactors: string;
  constraints: string;
  controllableFactors: string;
  possibleResponses: string;
  chosenNextStep: string;
  outcome: string;
  lesson: string;
  status: ChallengeStatus;
  updatedAt: string;
};

export const CHALLENGES_STORAGE_KEY = "tizooma.challenges.v1";

export function createChallengeId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function emptyChallenge(): PersonalChallenge {
  return {
    id: createChallengeId(),
    title: "",
    context: "",
    contributingFactors: "",
    constraints: "",
    controllableFactors: "",
    possibleResponses: "",
    chosenNextStep: "",
    outcome: "",
    lesson: "",
    status: "open",
    updatedAt: new Date().toISOString(),
  };
}

export function loadChallenges(): PersonalChallenge[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(CHALLENGES_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as PersonalChallenge[]) : [];
  } catch {
    return [];
  }
}

export function saveChallenges(challenges: PersonalChallenge[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CHALLENGES_STORAGE_KEY, JSON.stringify(challenges));
  window.dispatchEvent(new CustomEvent("tizooma:challenges-updated"));
}
