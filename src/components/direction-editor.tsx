"use client";

import { ArrowDown, ArrowUp, Archive, Plus, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  createDirectionItem,
  DirectionItem,
  PersonalDirection,
} from "@/lib/personal-direction";
import {
  loadPersonalDirectionRemote,
  savePersonalDirectionRemote,
} from "@/lib/supabase/persistence";

type ItemGroupProps = {
  title: string;
  description: string;
  items: DirectionItem[];
  onChange: (items: DirectionItem[]) => void;
};

function ItemGroup({ title, description, items, onChange }: ItemGroupProps) {
  const activeItems = items.filter((item) => !item.archived);

  function updateItem(id: string, text: string) {
    onChange(items.map((item) => (item.id === id ? { ...item, text } : item)));
  }

  function moveItem(id: string, direction: -1 | 1) {
    const index = activeItems.findIndex((item) => item.id === id);
    const targetIndex = index + direction;
    if (index < 0 || targetIndex < 0 || targetIndex >= activeItems.length) {
      return;
    }

    const reorderedActive = [...activeItems];
    [reorderedActive[index], reorderedActive[targetIndex]] = [
      reorderedActive[targetIndex],
      reorderedActive[index],
    ];

    const archivedItems = items.filter((item) => item.archived);
    onChange([...reorderedActive, ...archivedItems]);
  }

  function archiveItem(id: string) {
    onChange(items.map((item) => (item.id === id ? { ...item, archived: true } : item)));
  }

  return (
    <section className="direction-form-section" aria-labelledby={`${title}-heading`}>
      <div className="direction-section-heading">
        <div>
          <h2 id={`${title}-heading`}>{title}</h2>
          <p>{description}</p>
        </div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => onChange([...items, createDirectionItem()])}
        >
          <Plus aria-hidden="true" size={15} />
          Add
        </Button>
      </div>

      {activeItems.length === 0 ? (
        <p className="direction-inline-empty">No active {title.toLowerCase()} yet.</p>
      ) : (
        <div className="direction-item-list">
          {activeItems.map((item, index) => (
            <div className="direction-item-row" key={item.id}>
              <input
                type="text"
                value={item.text}
                onChange={(event) => updateItem(item.id, event.target.value)}
                placeholder={title === "Values" ? "For example, honesty" : "For example, seek clarity"}
                aria-label={`${title} ${index + 1}`}
              />
              <button
                type="button"
                className="direction-icon-button"
                onClick={() => moveItem(item.id, -1)}
                disabled={index === 0}
                aria-label={`Move ${title.toLowerCase()} ${index + 1} up`}
              >
                <ArrowUp aria-hidden="true" size={16} />
              </button>
              <button
                type="button"
                className="direction-icon-button"
                onClick={() => moveItem(item.id, 1)}
                disabled={index === activeItems.length - 1}
                aria-label={`Move ${title.toLowerCase()} ${index + 1} down`}
              >
                <ArrowDown aria-hidden="true" size={16} />
              </button>
              <button
                type="button"
                className="direction-icon-button"
                onClick={() => archiveItem(item.id)}
                aria-label={`Archive ${title.toLowerCase()} ${index + 1}`}
              >
                <Archive aria-hidden="true" size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function DirectionEditorForm() {
  const [direction, setDirection] = useState<PersonalDirection>({ ownerName: "", vision: "", values: [], principles: [], updatedAt: null });
  const [savedMessage, setSavedMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    void loadPersonalDirectionRemote().then((result) => {
      if (!active) return;
      if (result.ok && result.data) {
        setDirection((current) => ({
          ...current,
          ownerName: result.data.ownerName,
          vision: result.data.vision,
          values: result.data.values as PersonalDirection["values"],
          principles: result.data.principles as PersonalDirection["principles"],
          updatedAt: result.data.updatedAt,
        }));
      } else if (!result.ok) {
        setLoadError(result.message);
      }
      setLoading(false);
    }).catch(() => {
      if (active) {
        setLoadError("Your direction could not be loaded. Check your connection and try again.");
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  async function saveDirection(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    try {
      const remote = await savePersonalDirectionRemote(direction);
      if (remote.ok) setDirection((current) => ({ ...current, updatedAt: new Date().toISOString() }));
      setSavedMessage(remote.ok ? "Your direction is saved privately." : remote.message);
    } catch {
      setSavedMessage("Your direction could not be saved. Your edits remain here; try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="direction-form" onSubmit={saveDirection}>
      {loading && (
        <p className="content-loading" role="status" aria-live="polite">
          Loading your direction...
        </p>
      )}
      {loadError && <p className="form-feedback form-feedback-error" role="alert">{loadError}</p>}
      <fieldset className="direction-form-fields" disabled={loading || Boolean(loadError)}>
      <section className="direction-form-section">
        <label htmlFor="owner-name">Name</label>
        <input
          id="owner-name"
          type="text"
          value={direction.ownerName}
          onChange={(event) =>
            setDirection((current) => ({ ...current, ownerName: event.target.value }))
          }
          placeholder="What would you like TIZOOMA to call you?"
        />
      </section>

      <section className="direction-form-section">
        <label htmlFor="personal-vision">Personal vision</label>
        <p className="direction-field-description">
          Describe the kind of life or person you want to grow toward.
        </p>
        <textarea
          id="personal-vision"
          value={direction.vision}
          onChange={(event) =>
            setDirection((current) => ({ ...current, vision: event.target.value }))
          }
          rows={5}
          placeholder="Write in your own words..."
        />
      </section>

      <ItemGroup
        title="Values"
        description="Qualities you want your choices to reflect."
        items={direction.values}
        onChange={(values) => setDirection((current) => ({ ...current, values }))}
      />

      <ItemGroup
        title="Principles"
        description="Guiding commitments you can return to when deciding."
        items={direction.principles}
        onChange={(principles) =>
          setDirection((current) => ({ ...current, principles }))
        }
      />
      </fieldset>

      <div className="direction-save-row">
        <p role="status" aria-live="polite">
          {savedMessage}
        </p>
        <Button type="submit" disabled={saving || loading || Boolean(loadError)}>
          <Save aria-hidden="true" size={16} />
          Save direction
        </Button>
      </div>
    </form>
  );
}

export function DirectionEditor() {
  return <DirectionEditorForm />;
}
