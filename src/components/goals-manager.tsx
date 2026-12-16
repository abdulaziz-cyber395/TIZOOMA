"use client";

import { Check, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  emptyGoal,
  GoalMilestone,
  GoalStatus,
  PersonalGoal,
  createId,
} from "@/lib/goals";
import {
  loadGoalsRemote,
  saveGoalsRemote,
  deleteGoalRemote,
  deleteGoalMilestoneRemote,
} from "@/lib/supabase/persistence";

function GoalsForm() {
  const [goals, setGoals] = useState<PersonalGoal[]>([]);
  const [savedMessage, setSavedMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    void loadGoalsRemote().then((result) => {
      if (!active) return;
      if (result.ok) {
        setGoals(result.data as PersonalGoal[]);
      } else {
        setLoadError(result.message);
      }
      setLoading(false);
    }).catch(() => {
      if (active) {
        setLoadError("Your goals could not be loaded. Check your connection and try again.");
        setLoading(false);
      }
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
    const deleted = goals.find((goal) => goal.id === id);
    setGoals(goals.filter((goal) => goal.id !== id));
    try {
      const remote = await deleteGoalRemote(id);
      if (remote.ok) return;
      if (deleted) setGoals((current) => current.some((goal) => goal.id === id) ? current : [...current, deleted]);
      setSavedMessage(remote.message);
    } catch {
      if (deleted) setGoals((current) => current.some((goal) => goal.id === id) ? current : [...current, deleted]);
      setSavedMessage("This goal could not be deleted. It remains available.");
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

  async function deleteMilestone(goalId: string, milestoneId: string) {
    const goal = goals.find((item) => item.id === goalId);
    const milestone = goal?.milestones.find((item) => item.id === milestoneId);
    setGoals((current) => current.map((item) => item.id === goalId
      ? { ...item, milestones: item.milestones.filter((entry) => entry.id !== milestoneId) }
      : item));
    try {
      const result = await deleteGoalMilestoneRemote(goalId, milestoneId);
      if (!result.ok) {
        if (milestone) setGoals((current) => current.map((item) => item.id === goalId
          ? { ...item, milestones: item.milestones.some((entry) => entry.id === milestoneId) ? item.milestones : [...item.milestones, milestone] }
          : item));
        setSavedMessage(result.message);
      }
    } catch {
      if (milestone) setGoals((current) => current.map((item) => item.id === goalId
        ? { ...item, milestones: item.milestones.some((entry) => entry.id === milestoneId) ? item.milestones : [...item.milestones, milestone] }
        : item));
      setSavedMessage("This milestone could not be removed. Your goal remains available.");
    }
  }

  async function saveGoalsForm() {
    setSaving(true);
    try {
      const remote = await saveGoalsRemote(goals);
      setSavedMessage(remote.ok ? "Your goals are saved privately." : remote.message);
    } catch {
      setSavedMessage("Your goals could not be saved. Your edits remain here; try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="goals-manager">
      {loading && (
        <p className="content-loading" role="status" aria-live="polite">
          Loading your goals...
        </p>
      )}
      {loadError && <p className="form-feedback form-feedback-error" role="alert">{loadError}</p>}
      {goals.length === 0 ? (
        <section className="goals-empty">
          <h2>Begin with one outcome that matters</h2>
          <p>A goal can have a reason, milestones and one practical next action.</p>
          <Button type="button" onClick={addGoal} disabled={loading || Boolean(loadError)}>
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
                  disabled={loading || saving}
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
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          aria-label={`Remove milestone ${milestone.title || "without a title"}`}
                          onClick={() => deleteMilestone(goal.id, milestone.id)}
                          disabled={saving || loading}
                        >
                          <Trash2 aria-hidden="true" size={15} />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          ))}
          <Button type="button" variant="secondary" onClick={addGoal} disabled={loading || saving || Boolean(loadError)}>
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
          <Button type="button" onClick={saveGoalsForm} disabled={saving || loading || Boolean(loadError)}>
            <Check aria-hidden="true" size={16} />
            Save goals
          </Button>
        </div>
      )}
    </div>
  );
}

export function GoalsManager() { return <GoalsForm />; }
