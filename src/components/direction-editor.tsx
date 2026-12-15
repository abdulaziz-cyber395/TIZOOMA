"use client";

import { ArrowDown, ArrowUp, Archive, Plus, Save } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import {
  createDirectionItem,
  DirectionItem,
  loadPersonalDirection,
  PersonalDirection,
  savePersonalDirection,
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

function subscribeToDirection(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("tizooma:direction-updated", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("tizooma:direction-updated", callback);
  };
}

function getDirectionSnapshot() {
  return JSON.stringify(loadPersonalDirection());
}

function getServerDirectionSnapshot() {
  return "";
}

function DirectionEditorForm({ initialDirection }: { initialDirection: PersonalDirection }) {
  const [direction, setDirection] = useState<PersonalDirection>(initialDirection);
  const [savedMessage, setSavedMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  async function saveDirection(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    const saved = savePersonalDirection(direction);
    setDirection(saved);
    const remote = await savePersonalDirectionRemote(direction);
    setSavedMessage(
      remote.ok
        ? "Your direction is saved privately."
        : `${remote.message} A local copy is still available on this device.`,
    );
    setSaving(false);
  }

  return (
    <form className="direction-form" onSubmit={saveDirection}>
      {loading && (
        <p className="content-loading" role="status" aria-live="polite">
          Loading your direction...
        </p>
      )}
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

      <div className="direction-save-row">
        <p role="status" aria-live="polite">
          {savedMessage}
        </p>
        <Button type="submit" disabled={saving}>
          <Save aria-hidden="true" size={16} />
          Save direction
        </Button>
      </div>
    </form>
  );
}

export function DirectionEditor() {
  const snapshot = useSyncExternalStore(
    subscribeToDirection,
    getDirectionSnapshot,
    getServerDirectionSnapshot,
  );
  const initialDirection = snapshot
    ? (JSON.parse(snapshot) as PersonalDirection)
    : {
        ownerName: "",
        vision: "",
        values: [],
        principles: [],
        updatedAt: null,
      };

  return <DirectionEditorForm key={snapshot} initialDirection={initialDirection} />;
}
