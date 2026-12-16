"use client";

import { Check, Plus, Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  createJournalId,
  JournalEntry,
  WeeklyReflection,
} from "@/lib/journal";
import {
  loadJournalRemote,
  saveJournalRemote,
  deleteJournalEntryRemote,
} from "@/lib/supabase/persistence";

function JournalForm() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [reflection, setReflection] = useState<WeeklyReflection>({ movedForward: "", difficult: "", learned: "", change: "", updatedAt: "" });
  const [search, setSearch] = useState("");
  const [savedMessage, setSavedMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    void loadJournalRemote().then((result) => {
      if (!active) return;
      if (result.ok) {
        setEntries(result.entries);
        if (result.reflection) setReflection(result.reflection);
      } else setLoadError(result.message);
      setLoading(false);
    }).catch(() => {
      if (active) {
        setLoadError("Your journal could not be loaded. Check your connection and try again.");
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  function addEntry() {
    const today = new Date().toISOString().slice(0, 10);
    setEntries([
      ...entries,
      {
        id: createJournalId(),
        title: "",
        body: "",
        date: today,
        updatedAt: new Date().toISOString(),
      },
    ]);
  }

  function updateEntry(id: string, update: Partial<JournalEntry>) {
    setEntries((current) =>
      current.map((entry) => (entry.id === id ? { ...entry, ...update } : entry)),
    );
  }

  async function save() {
    setSaving(true);
    try {
      const timestampedReflection = {
        ...reflection,
        updatedAt: new Date().toISOString(),
      };
      setReflection(timestampedReflection);
      const remote = await saveJournalRemote(entries, timestampedReflection);
      setSavedMessage(remote.ok
        ? "Your journal and weekly reflection are saved privately."
        : remote.message);
    } catch {
      setSavedMessage("Your journal could not be saved. Your edits remain here; try again.");
    } finally {
      setSaving(false);
    }
  }

  const filteredEntries = entries.filter((entry) => {
    const value = `${entry.title} ${entry.body}`.toLowerCase();
    return value.includes(search.toLowerCase());
  });

  return (
    <div className="goals-manager">
      {loading && (
        <p className="content-loading" role="status" aria-live="polite">
          Loading your journal...
        </p>
      )}
      {loadError && <p className="form-feedback form-feedback-error" role="alert">{loadError}</p>}
      <section className="journal-search">
        <Search aria-hidden="true" size={17} />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search your journal"
          aria-label="Search journal"
        />
        <Button type="button" onClick={addEntry} disabled={loading || Boolean(loadError)}>
          <Plus aria-hidden="true" size={16} />
          New entry
        </Button>
      </section>

      {entries.length === 0 ? (
        <section className="goals-empty">
          <h2>Begin with what is on your mind</h2>
          <p>Write freely. Prompts are available below, but a journal does not need a format.</p>
        </section>
      ) : filteredEntries.length === 0 ? (
        <section className="goals-empty">
          <h2>No entries match your search</h2>
          <p>Try another word or clear the search field.</p>
        </section>
      ) : (
        <div className="goal-list">
          {filteredEntries.map((entry) => (
            <section className="goal-editor-card" key={entry.id}>
              <div className="goal-editor-heading">
                <input
                  className="journal-title"
                  value={entry.title}
                  onChange={(event) => updateEntry(entry.id, { title: event.target.value })}
                  placeholder="Untitled reflection"
                  aria-label="Journal entry title"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={async () => {
                    const deleted = entry;
                    setEntries(entries.filter((item) => item.id !== entry.id));
                    try {
                      const remote = await deleteJournalEntryRemote(entry.id);
                      if (remote.ok) return;
                      setEntries((current) => current.some((item) => item.id === entry.id) ? current : [...current, deleted]);
                      setSavedMessage(remote.message);
                    } catch {
                      setEntries((current) => current.some((item) => item.id === entry.id) ? current : [...current, deleted]);
                      setSavedMessage("This journal entry could not be deleted. It remains available.");
                    }
                  }}
                >
                  <Trash2 aria-hidden="true" size={15} />
                  Delete
                </Button>
              </div>
              <div className="goal-fields">
                <label htmlFor={`journal-date-${entry.id}`}>Date</label>
                <input
                  id={`journal-date-${entry.id}`}
                  type="date"
                  value={entry.date}
                  onChange={(event) => updateEntry(entry.id, { date: event.target.value })}
                />
                <label htmlFor={`journal-body-${entry.id}`}>Journal entry</label>
                <textarea
                  id={`journal-body-${entry.id}`}
                  value={entry.body}
                  onChange={(event) => updateEntry(entry.id, { body: event.target.value })}
                  rows={8}
                  placeholder="Write in your own words..."
                />
              </div>
            </section>
          ))}
        </div>
      )}

      <section className="goal-editor-card" aria-labelledby="weekly-reflection-heading">
        <h2 id="weekly-reflection-heading">Weekly reflection</h2>
        <div className="goal-fields">
          {[
            ["movedForward", "What moved forward?", "Even small signs of progress count."],
            ["difficult", "What was difficult?", "Describe the context without turning it into a verdict."],
            ["learned", "What did you learn?", "Notice a pattern, insight or change in understanding."],
            ["change", "What should change?", "Choose one adjustment for the coming week."],
          ].map(([key, label, placeholder]) => (
            <div key={key}>
              <label htmlFor={`reflection-${key}`}>{label}</label>
              <textarea
                id={`reflection-${key}`}
                value={reflection[key as keyof WeeklyReflection] as string}
                onChange={(event) =>
                  setReflection((current) => ({
                    ...current,
                    [key]: event.target.value,
                  }))
                }
                rows={3}
                placeholder={placeholder}
              />
            </div>
          ))}
        </div>
      </section>

      <div className="direction-save-row">
        <p role="status" aria-live="polite">
          {savedMessage}
        </p>
        <Button type="button" onClick={save} disabled={saving || loading || Boolean(loadError)}>
          <Check aria-hidden="true" size={16} />
          Save journal
        </Button>
      </div>
    </div>
  );
}

export function JournalManager() {
  return <JournalForm />;
}
