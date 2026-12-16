"use client";

import { useEffect, useState } from "react";
import { BookOpen, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createId } from "@/lib/goals";
import {
  DevelopmentArea,
  loadDevelopmentRemote,
  saveDevelopmentAreaRemote,
  saveDevelopmentPracticeRemote,
} from "@/lib/supabase/persistence";

type PracticeDraft = { activity: string; observation: string };

function emptyArea(): DevelopmentArea {
  return {
    id: createId(),
    title: "",
    reason: "",
    desiredImprovement: "",
    status: "active",
    updatedAt: new Date().toISOString(),
    sessions: [],
  };
}

export function DevelopmentManager() {
  const [areas, setAreas] = useState<DevelopmentArea[]>([]);
  const [persistedIds, setPersistedIds] = useState<Set<string>>(new Set());
  const [drafts, setDrafts] = useState<Record<string, PracticeDraft>>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [savingId, setSavingId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    void loadDevelopmentRemote().then((result) => {
      if (!active) return;
      if (result.ok) {
        setAreas(result.data);
        setPersistedIds(new Set(result.data.map((area) => area.id)));
      }
      else setLoadError(result.message);
      setLoading(false);
    }).catch(() => {
      if (active) {
        setLoadError("Your development areas could not be loaded. Check your connection and try again.");
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  function updateArea(id: string, changes: Partial<DevelopmentArea>) {
    setAreas((current) => current.map((area) => area.id === id ? { ...area, ...changes } : area));
  }

  async function saveArea(area: DevelopmentArea) {
    setSavingId(area.id);
    try {
      const result = await saveDevelopmentAreaRemote(area);
      if (result.ok) setPersistedIds((current) => new Set(current).add(area.id));
      setMessage(result.ok ? "Your development area is saved privately." : result.message);
    } catch {
      setMessage("This development area could not be saved. Your edits remain here; try again.");
    } finally {
      setSavingId("");
    }
  }

  async function savePractice(area: DevelopmentArea) {
    const draft = drafts[area.id];
    if (!draft?.activity.trim()) return;
    setSavingId(area.id);
    const sessionDate = new Date().toISOString().slice(0, 10);
    const session = {
      id: createId(),
      developmentAreaId: area.id,
      sessionDate,
      activity: draft.activity.trim(),
      observation: draft.observation.trim(),
    };
    try {
      const result = await saveDevelopmentPracticeRemote(session);
      if (result.ok) {
        setAreas((current) => current.map((item) => item.id === area.id
          ? { ...item, sessions: [session, ...item.sessions] }
          : item));
        setDrafts((current) => ({ ...current, [area.id]: { activity: "", observation: "" } }));
      }
      setMessage(result.ok ? "Practice note saved." : result.message);
    } catch {
      setMessage("Your practice note could not be saved. Your text remains here; try again.");
    } finally {
      setSavingId("");
    }
  }

  return (
    <div className="goals-manager">
      {loading && <p className="content-loading" role="status">Loading your development areas…</p>}
      {loadError && <p className="form-feedback form-feedback-error" role="alert">{loadError}</p>}
      {message && <p className="form-feedback" role="status" aria-live="polite">{message}</p>}
      {!loading && !loadError && areas.length === 0 && (
        <section className="goals-empty">
          <BookOpen aria-hidden="true" size={20} />
          <h2>Build a capability that matters to you</h2>
          <p>Choose a skill or area to develop, say why it matters, then record practice and what you notice.</p>
          <Button type="button" onClick={() => setAreas([emptyArea()])}>
            <Plus aria-hidden="true" size={16} /> Add a development area
          </Button>
        </section>
      )}
      {areas.map((area, index) => (
        <section className="goal-editor-card development-card" key={area.id}>
          <div className="goal-editor-heading">
            <h2>Development area {index + 1}</h2>
            <label>
              <span className="sr-only">Status</span>
              <select
                value={area.status}
                onChange={(event) => updateArea(area.id, { status: event.target.value })}
                disabled={loading || Boolean(loadError)}
              >
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            </label>
          </div>
          <div className="goal-fields">
            <label htmlFor={`development-title-${area.id}`}>Skill or area</label>
            <input
              id={`development-title-${area.id}`}
              value={area.title}
              onChange={(event) => updateArea(area.id, { title: event.target.value })}
              placeholder="For example, clear communication"
              disabled={loading || Boolean(loadError)}
            />
            <label htmlFor={`development-reason-${area.id}`}>Why does this matter?</label>
            <textarea
              id={`development-reason-${area.id}`}
              rows={3}
              value={area.reason}
              onChange={(event) => updateArea(area.id, { reason: event.target.value })}
              placeholder="Connect this capability to something you care about."
              disabled={loading || Boolean(loadError)}
            />
            <label htmlFor={`development-outcome-${area.id}`}>What would improvement look like?</label>
            <textarea
              id={`development-outcome-${area.id}`}
              rows={3}
              value={area.desiredImprovement}
              onChange={(event) => updateArea(area.id, { desiredImprovement: event.target.value })}
              placeholder="Describe a useful change you could notice."
              disabled={loading || Boolean(loadError)}
            />
          </div>
          <div className="direction-save-row">
            <span />
            <Button type="button" onClick={() => saveArea(area)} disabled={savingId === area.id || !area.title.trim()}>
              <Check aria-hidden="true" size={16} /> Save area
            </Button>
          </div>
          <div className="development-practice">
            <h3>Practice and learning</h3>
            {area.sessions.slice(0, 3).map((session) => (
              <article className="development-session" key={session.id}>
                <p className="card-kicker">{session.sessionDate}</p>
                <p>{session.activity}</p>
                {session.observation && <p>{session.observation}</p>}
              </article>
            ))}
            <label htmlFor={`practice-activity-${area.id}`}>What did you practise or learn?</label>
            <textarea
              id={`practice-activity-${area.id}`}
              rows={2}
              value={drafts[area.id]?.activity ?? ""}
              onChange={(event) => setDrafts((current) => ({ ...current, [area.id]: { ...current[area.id], activity: event.target.value, observation: current[area.id]?.observation ?? "" } }))}
              disabled={!persistedIds.has(area.id) || savingId === area.id}
            />
            <label htmlFor={`practice-observation-${area.id}`}>What did you notice?</label>
            <textarea
              id={`practice-observation-${area.id}`}
              rows={2}
              value={drafts[area.id]?.observation ?? ""}
              onChange={(event) => setDrafts((current) => ({ ...current, [area.id]: { ...current[area.id], activity: current[area.id]?.activity ?? "", observation: event.target.value } }))}
              disabled={!persistedIds.has(area.id) || savingId === area.id}
            />
            <Button type="button" variant="secondary" onClick={() => savePractice(area)} disabled={!persistedIds.has(area.id) || savingId === area.id || !drafts[area.id]?.activity.trim()}>
              <Plus aria-hidden="true" size={15} /> Record practice
            </Button>
          </div>
        </section>
      ))}
      {areas.length > 0 && !loadError && (
        <Button type="button" variant="secondary" onClick={() => setAreas((current) => [...current, emptyArea()])} disabled={loading || Boolean(loadError)}>
          <Plus aria-hidden="true" size={16} /> Add another area
        </Button>
      )}
    </div>
  );
}
