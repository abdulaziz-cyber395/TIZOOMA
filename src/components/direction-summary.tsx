"use client";

import { Compass } from "lucide-react";
import { useSyncExternalStore } from "react";
import { loadPersonalDirection } from "@/lib/personal-direction";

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

export function DirectionSummary() {
  const snapshot = useSyncExternalStore(
    subscribeToDirection,
    getDirectionSnapshot,
    getServerDirectionSnapshot,
  );
  const direction = snapshot ? JSON.parse(snapshot) : { vision: "" };

  if (!direction.vision) {
    return (
      <div className="direction-empty">
        <Compass aria-hidden="true" size={18} />
        <p>Your vision and guiding principles will appear here when you add them.</p>
      </div>
    );
  }

  return (
    <div className="direction-summary">
      <Compass aria-hidden="true" size={18} />
      <p>{direction.vision}</p>
    </div>
  );
}
