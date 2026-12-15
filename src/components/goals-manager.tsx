"use client";

import { Check, Plus, Trash2 } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import {
  emptyGoal,
  GoalMilestone,
  GoalStatus,
  loadGoals,
  PersonalGoal,
  saveGoals,
  createId,
} from "@/lib/goals";
import {
  loadGoalsRemote,
  saveGoalsRemote,
  deleteGoalRemote,
} from "@/lib/supabase/persistence";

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

function GoalsForm({ initialGoals }: { initialGoals: PersonalGoal[] }) {
  const [goals, setGoals] = useState(initialGoals);
  const [savedMessage, setSavedMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    void loadGoalsRemote().then((result) => {
      if (!active) return;
      if (result.ok) {
        setGoals(result.data as PersonalGoal[]);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  function persist(nextGoals: PersonalGoal[]) {
    const timestamped = nextGoals.map((goal) => ({
      ...goal,
      updatedAt: new Date().toISOString(),
    }));
    setGoals(timestamped);
    saveGoals(timestamped);
  }

  function addGoal() {
    persist([...goals, emptyGoal()]);
  }

  function updateGoal(id: string, update: Partial<PersonalGoal>) {
    setGoals((current) =>
      current.map((goal) => (goal.id === id ? { ...goal, ...update } : goal)),
    );
  }

  async function deleteGoal(id: string) {
    persist(goals.filter((goal) => goal.id !== id));
    const remote = await deleteGoalRemote(id);
    if (!remote.ok) {
      setSavedMessage(`${remote.message} The local view has been updated.`);
    }
  }

  function addMilestone(goal: PersonalGoal) {
    const milestone: GoalMilestone = {
      id: createId(),
      title: "",
      dueDate: "",
      notes: "",
      completed: false,
    };
    persist(
      goals.map((item) =>
        item.id === goal.id
          ? { ...item, milestones: [...item.milestones, milestone] }
          : item,
      ),
    );
  }

  function updateMilestone(
    goalId: string,
    milestoneId: string,
    update: Partial<GoalMilestone>,
  ) {
    persist(
      goals.map((goal) =>
        goal.id === goalId
          ? {
              ...goal,
              milestones: goal.milestones.map((milestone) =>
                milestone.id === milestoneId
                  ? { ...milestone, ...update }
                  : milestone,
              ),
            }
          : goal,
      ),
    );
  }

  async function saveGoalsForm() {
    setSaving(true);
    persist(goals);
    const remote = await saveGoalsRemote(goals);
    setSavedMessage(
      remote.ok
        ? "Your goals are saved privately."
        : `${remote.message} A local copy is still available on this device.`,
    );
    setSaving(false);
  }

  return (
    <div className="goals-manager">
      {loading && (
        <p className="content-loading" role="status" aria-live="polite">
          Loading your goals...
        </p>
      )}
      {goals.length === 0 ? (
        <section className="goals-empty">
          <h2>Begin with one outcome that matters</h2>
          <p>A goal can have a reason, milestones and one practical next action.</p>
          <Button type="button" onClick={addGoal}>
            <Plus aria-hidden="true" size={16} />
            Create a goal
          </Button>
        </section>
      ) : (
        <div className="goal-list">
          {goals.map((goal, index) => (
            <section className="goal-editor-card" key={goal.id}>
              <div className="goal-editor-heading">
                <h2>Goal {index + 1}</h2>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteGoal(goal.id)}
                >
                  <Trash2 aria-hidden="true" size={15} />
                  Delete
                </Button>
              </div>

              <div className="goal-fields">
                <label htmlFor={`goal-title-${goal.id}`}>Goal</label>
                <input
                  id={`goal-title-${goal.id}`}
                  value={goal.title}
                  onChange={(event) => updateGoal(goal.id, { title: event.target.value })}
                  placeholder="What outcome matters?"
                />

                <label htmlFor={`goal-reason-${goal.id}`}>Reason</label>
                <textarea
                  id={`goal-reason-${goal.id}`}
                  value={goal.reason}
                  onChange={(event) => updateGoal(goal.id, { reason: event.target.value })}
                  rows={3}
                  placeholder="Why is this important now?"
                />

                <label htmlFor={`goal-outcome-${goal.id}`}>Desired outcome</label>
                <textarea
                  id={`goal-outcome-${goal.id}`}
                  value={goal.desiredOutcome}
                  onChange={(event) =>
                    updateGoal(goal.id, { desiredOutcome: event.target.value })
                  }
                  rows={3}
                  placeholder="What would meaningful progress look like?"
                />

                <div className="goal-field-grid">
                  <div>
                    <label htmlFor={`goal-time-${goal.id}`}>Timeframe</label>
                    <input
                      id={`goal-time-${goal.id}`}
                      value={goal.timeframe}
                      onChange={(event) =>
                        updateGoal(goal.id, { timeframe: event.target.value })
                      }
                      placeholder="For example, this quarter"
                    />
                  </div>
                  <div>
                    <label htmlFor={`goal-status-${goal.id}`}>Status</label>
                    <select
                      id={`goal-status-${goal.id}`}
                      value={goal.status}
                      onChange={(event) =>
                        updateGoal(goal.id, {
                          status: event.target.value as GoalStatus,
                        })
                      }
                    >
                      <option value="active">Active</option>
                      <option value="paused">Paused</option>
                      <option value="completed">Completed</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                <label htmlFor={`goal-next-${goal.id}`}>Next action</label>
                <input
                  id={`goal-next-${goal.id}`}
                  value={goal.nextAction}
                  onChange={(event) =>
                    updateGoal(goal.id, { nextAction: event.target.value })
                  }
                  placeholder="Choose one concrete next step"
                />
              </div>

              <div className="milestone-section">
                <div className="milestone-heading">
                  <h3>Milestones</h3>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => addMilestone(goal)}
                  >
                    <Plus aria-hidden="true" size={15} />
                    Add milestone
                  </Button>
                </div>
                {goal.milestones.length === 0 ? (
                  <p className="direction-inline-empty">
                    No milestones yet.
                  </p>
                ) : (
                  <div className="milestone-list">
                    {goal.milestones.map((milestone) => (
                      <div className="milestone-row" key={milestone.id}>
                        <button
                          type="button"
                          className={
                            milestone.completed
                              ? "milestone-check is-complete"
                              : "milestone-check"
                          }
                          aria-label={
                            milestone.completed
                              ? `Mark ${milestone.title || "milestone"} incomplete`
                              : `Mark ${milestone.title || "milestone"} complete`
                          }
                          onClick={() =>
                            updateMilestone(goal.id, milestone.id, {
                              completed: !milestone.completed,
                            })
                          }
                        >
                          {milestone.completed && <Check aria-hidden="true" size={15} />}
                        </button>
                        <input
                          value={milestone.title}
                          onChange={(event) =>
                            updateMilestone(goal.id, milestone.id, {
                              title: event.target.value,
                            })
                          }
                          placeholder="Milestone"
                          aria-label="Milestone title"
                        />
                        <input
                          type="date"
                          value={milestone.dueDate}
                          onChange={(event) =>
                            updateMilestone(goal.id, milestone.id, {
                              dueDate: event.target.value,
                            })
                          }
                          aria-label="Milestone due date"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          ))}
          <Button type="button" variant="secondary" onClick={addGoal}>
            <Plus aria-hidden="true" size={16} />
            Add another goal
          </Button>
        </div>
      )}

      {goals.length > 0 && (
        <div className="direction-save-row">
          <p role="status" aria-live="polite">
            {savedMessage}
          </p>
          <Button type="button" onClick={saveGoalsForm} disabled={saving}>
            <Check aria-hidden="true" size={16} />
            Save goals
          </Button>
        </div>
      )}
    </div>
  );
}

export function GoalsManager() {
  const snapshot = useSyncExternalStore(
    subscribeToGoals,
    getGoalsSnapshot,
    getServerGoalsSnapshot,
  );
  const initialGoals = snapshot ? (JSON.parse(snapshot) as PersonalGoal[]) : [];
  return <GoalsForm key={snapshot} initialGoals={initialGoals} />;
}
