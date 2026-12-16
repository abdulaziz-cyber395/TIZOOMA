"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PersonalGoal } from "@/lib/goals";
import { loadGoalsRemote } from "@/lib/supabase/persistence";

export function GoalsSummary() {
  const [goals, setGoals] = useState<PersonalGoal[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void loadGoalsRemote().then((result) => {
      if (!active) return;
      if (result.ok) setGoals(result.data as PersonalGoal[]);
      else setError(result.message);
      setLoading(false);
    }).catch(() => {
      if (active) {
        setError("Your goals could not be loaded.");
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  if (error) return <p className="form-feedback form-feedback-error" role="alert">{error}</p>;
  if (loading) return <p className="content-loading" role="status">Loading your goals…</p>;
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
