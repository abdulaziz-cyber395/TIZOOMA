export type DirectionItem = {
  id: string;
  text: string;
  archived: boolean;
};

export type PersonalDirection = {
  ownerName: string;
  vision: string;
  values: DirectionItem[];
  principles: DirectionItem[];
  updatedAt: string | null;
};

export const PERSONAL_DIRECTION_STORAGE_KEY = "tizooma.personal-direction.v1";

export const emptyPersonalDirection: PersonalDirection = {
  ownerName: "",
  vision: "",
  values: [],
  principles: [],
  updatedAt: null,
};

export function createDirectionItem(text = ""): DirectionItem {
  return {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    archived: false,
  };
}

export function loadPersonalDirection(): PersonalDirection {
  if (typeof window === "undefined") {
    return emptyPersonalDirection;
  }

  try {
    const stored = window.localStorage.getItem(PERSONAL_DIRECTION_STORAGE_KEY);
    if (!stored) {
      return emptyPersonalDirection;
    }

    const parsed = JSON.parse(stored) as Partial<PersonalDirection>;
    return {
      ownerName: typeof parsed.ownerName === "string" ? parsed.ownerName : "",
      vision: typeof parsed.vision === "string" ? parsed.vision : "",
      values: Array.isArray(parsed.values) ? parsed.values : [],
      principles: Array.isArray(parsed.principles) ? parsed.principles : [],
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : null,
    };
  } catch {
    return emptyPersonalDirection;
  }
}

export function savePersonalDirection(direction: PersonalDirection): PersonalDirection {
  const saved = {
    ...direction,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    window.localStorage.setItem(PERSONAL_DIRECTION_STORAGE_KEY, JSON.stringify(saved));
    window.dispatchEvent(new CustomEvent("tizooma:direction-updated"));
  }

  return saved;
}
