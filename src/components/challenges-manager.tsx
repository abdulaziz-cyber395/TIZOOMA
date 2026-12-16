"use client";

import { Check, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ChallengeStatus,
  emptyChallenge,
  PersonalChallenge,
} from "@/lib/challenges";
import {
  loadChallengesRemote,
  saveChallengesRemote,
  deleteChallengeRemote,
} from "@/lib/supabase/persistence";

function ChallengesForm() {
  const [challenges, setChallenges] = useState<PersonalChallenge[]>([]);
  const [savedMessage, setSavedMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    void loadChallengesRemote().then((result) => {
      if (!active) return;
      if (result.ok) {
        setChallenges(result.data as PersonalChallenge[]);
      } else setLoadError(result.message);
      setLoading(false);
    }).catch(() => {
      if (active) {
        setLoadError("Your challenges could not be loaded. Check your connection and try again.");
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  function update(id: string, update: Partial<PersonalChallenge>) {
    setChallenges((current) =>
      current.map((item) => (item.id === id ? { ...item, ...update } : item)),
    );
  }

  function addChallenge() {
    setChallenges([...challenges, emptyChallenge()]);
  }

  async function deleteChallenge(id: string) {
    const deleted = challenges.find((challenge) => challenge.id === id);
    setChallenges(challenges.filter((item) => item.id !== id));
    try {
      const remote = await deleteChallengeRemote(id);
      if (remote.ok) return;
      if (deleted) setChallenges((current) => current.some((challenge) => challenge.id === id) ? current : [...current, deleted]);
      setSavedMessage(remote.message);
    } catch {
      if (deleted) setChallenges((current) => current.some((challenge) => challenge.id === id) ? current : [...current, deleted]);
      setSavedMessage("This challenge could not be deleted. It remains available.");
    }
  }

  async function save() {
    setSaving(true);
    try {
      const remote = await saveChallengesRemote(
        challenges as unknown as Array<Record<string, unknown>>,
      );
      setSavedMessage(remote.ok ? "Your challenge is saved privately." : remote.message);
    } catch {
      setSavedMessage("Your challenge could not be saved. Your edits remain here; try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="goals-manager">
      {loading && (
        <p className="content-loading" role="status" aria-live="polite">
          Loading your challenges...
        </p>
      )}
      {loadError && <p className="form-feedback form-feedback-error" role="alert">{loadError}</p>}
      {challenges.length === 0 ? (
        <section className="goals-empty">
          <h2>Work through what is getting in the way</h2>
          <p>Capture the situation, examine it carefully and choose a practical next step.</p>
          <Button type="button" onClick={addChallenge} disabled={loading || Boolean(loadError)}>
            <Plus aria-hidden="true" size={16} />
            Work through a challenge
          </Button>
        </section>
      ) : (
        <div className="goal-list">
          {challenges.map((challenge, index) => (
            <section className="goal-editor-card" key={challenge.id}>
              <div className="goal-editor-heading">
                <h2>Challenge {index + 1}</h2>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteChallenge(challenge.id)}
                  disabled={loading || saving}
                >
                  <Trash2 aria-hidden="true" size={15} />
                  Delete
                </Button>
              </div>

              <div className="goal-fields">
                <label htmlFor={`challenge-title-${challenge.id}`}>Challenge</label>
                <input
                  id={`challenge-title-${challenge.id}`}
                  value={challenge.title}
                  onChange={(event) => update(challenge.id, { title: event.target.value })}
                  placeholder="Describe the difficulty in your own words"
                />

                <label htmlFor={`challenge-context-${challenge.id}`}>Context</label>
                <textarea
                  id={`challenge-context-${challenge.id}`}
                  value={challenge.context}
                  onChange={(event) => update(challenge.id, { context: event.target.value })}
                  rows={4}
                  placeholder="What is happening, and when?"
                />

                <label htmlFor={`challenge-factors-${challenge.id}`}>Contributing factors</label>
                <textarea
                  id={`challenge-factors-${challenge.id}`}
                  value={challenge.contributingFactors}
                  onChange={(event) =>
                    update(challenge.id, { contributingFactors: event.target.value })
                  }
                  rows={3}
                  placeholder="What might be influencing the situation?"
                />

                <label htmlFor={`challenge-constraints-${challenge.id}`}>Constraints</label>
                <textarea
                  id={`challenge-constraints-${challenge.id}`}
                  value={challenge.constraints}
                  onChange={(event) => update(challenge.id, { constraints: event.target.value })}
                  rows={3}
                  placeholder="What is fixed or difficult to change?"
                />

                <label htmlFor={`challenge-controllable-${challenge.id}`}>What is controllable</label>
                <textarea
                  id={`challenge-controllable-${challenge.id}`}
                  value={challenge.controllableFactors}
                  onChange={(event) =>
                    update(challenge.id, { controllableFactors: event.target.value })
                  }
                  rows={3}
                  placeholder="What is within your influence?"
                />

                <label htmlFor={`challenge-responses-${challenge.id}`}>Possible responses</label>
                <textarea
                  id={`challenge-responses-${challenge.id}`}
                  value={challenge.possibleResponses}
                  onChange={(event) =>
                    update(challenge.id, { possibleResponses: event.target.value })
                  }
                  rows={3}
                  placeholder="What options are worth considering?"
                />

                <label htmlFor={`challenge-next-${challenge.id}`}>Chosen next step</label>
                <input
                  id={`challenge-next-${challenge.id}`}
                  value={challenge.chosenNextStep}
                  onChange={(event) =>
                    update(challenge.id, { chosenNextStep: event.target.value })
                  }
                  placeholder="Choose one practical next step"
                />

                <label htmlFor={`challenge-status-${challenge.id}`}>Status</label>
                <select
                  id={`challenge-status-${challenge.id}`}
                  value={challenge.status}
                  onChange={(event) =>
                    update(challenge.id, { status: event.target.value as ChallengeStatus })
                  }
                >
                  {[
                    "open",
                    "exploring",
                    "action planned",
                    "reviewing",
                    "resolved",
                    "ongoing",
                    "archived",
                  ].map((status) => (
                    <option key={status} value={status}>
                      {status[0].toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>

                <label htmlFor={`challenge-outcome-${challenge.id}`}>Outcome</label>
                <textarea
                  id={`challenge-outcome-${challenge.id}`}
                  value={challenge.outcome}
                  onChange={(event) => update(challenge.id, { outcome: event.target.value })}
                  rows={3}
                  placeholder="What happened after the next step?"
                />

                <label htmlFor={`challenge-lesson-${challenge.id}`}>What was learned</label>
                <textarea
                  id={`challenge-lesson-${challenge.id}`}
                  value={challenge.lesson}
                  onChange={(event) => update(challenge.id, { lesson: event.target.value })}
                  rows={3}
                  placeholder="What will you keep or adjust?"
                />
              </div>
            </section>
          ))}
          <Button type="button" variant="secondary" onClick={addChallenge} disabled={loading || saving || Boolean(loadError)}>
            <Plus aria-hidden="true" size={16} />
            Add another challenge
          </Button>
        </div>
      )}

      {challenges.length > 0 && (
        <div className="direction-save-row">
          <p role="status" aria-live="polite">
            {savedMessage}
          </p>
          <Button type="button" onClick={save} disabled={saving || loading || Boolean(loadError)}>
            <Check aria-hidden="true" size={16} />
            Save challenge
          </Button>
        </div>
      )}
    </div>
  );
}

export function ChallengesManager() { return <ChallengesForm />; }
