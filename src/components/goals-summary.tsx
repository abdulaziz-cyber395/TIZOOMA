"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { loadGoals, PersonalGoal } from "@/lib/goals";

function subscribeToGoals(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("tizooma:goals-updated", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("tizooma:goals-updated", callback);
  };
}

function getGoalsSnapshot() {
  return JSON.stringify(loadGoals());
}

function getServerGoalsSnapshot() {
  return "[]";
}

export function GoalsSummary() {
  const snapshot = useSyncExternalStore(
    subscribeToGoals,
    getGoalsSnapshot,
    getServerGoalsSnapshot,
  );
  const goals = snapshot ? (JSON.parse(snapshot) as PersonalGoal[]) : [];
  const activeGoal = goals.find((goal) => goal.status === "active");

  if (!activeGoal) {
    return (
      <div className="empty-state">
        <p>Give an important intention a clear outcome and one practical next step.</p>
        <Link className="button-secondary-small" href="/goals">
          Create a goal
        </Link>
      </div>
    );
  }

  return (
    <div className="goal-summary">
      <h3>{activeGoal.title || "Untitled goal"}</h3>
      {activeGoal.desiredOutcome && <p>{activeGoal.desiredOutcome}</p>}
      {activeGoal.nextAction && (
        <Link className="next-step" href="/goals">
          <span>Next step</span>
          <strong>{activeGoal.nextAction}</strong>
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      )}
    </div>
  );
}
