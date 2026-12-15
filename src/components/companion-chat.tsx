"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export function CompanionChat() {
  const [message, setMessage] = useState("");
  const [context, setContext] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage || loading) {
      return;
    }

    setLoading(true);
    setError("");
    setMessages((current) => [
      ...current,
      { role: "user", content: trimmedMessage },
    ]);

    try {
      const response = await fetch("/api/companion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmedMessage,
          context: context.trim() || undefined,
        }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "The companion is unavailable.");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.reply ?? "" },
      ]);
      setMessage("");
    } catch (sendError) {
      setError(
        sendError instanceof Error
          ? sendError.message
          : "The companion is unavailable.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="companion-shell">
      <div className="companion-conversation" aria-live="polite">
        {messages.length === 0 ? (
          <div className="companion-empty">
            <h2>Where would you like to begin?</h2>
            <p>
              You control the context shared with the assistant. It cannot save
              or change a record unless you explicitly confirm a separate action.
            </p>
          </div>
        ) : (
          messages.map((item, index) => (
            <article
              className={`companion-message companion-message-${item.role}`}
              key={`${item.role}-${index}`}
            >
              <span>{item.role === "user" ? "You" : "TIZOOMA"}</span>
              <p>{item.content}</p>
            </article>
          ))
        )}
      </div>

      <form className="companion-composer" onSubmit={sendMessage}>
        <label htmlFor="companion-context">Selected context (optional)</label>
        <textarea
          id="companion-context"
          value={context}
          onChange={(event) => setContext(event.target.value)}
          rows={3}
          placeholder="Paste only the direction, goal or reflection you want the assistant to consider..."
        />

        <label htmlFor="companion-message">Message</label>
        <textarea
          id="companion-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={3}
          required
          placeholder="What would you like to think through?"
        />

        {error && <p className="companion-error" role="alert">{error}</p>}
        <Button type="submit" disabled={loading}>
          {loading ? "Thinking..." : "Send to companion"}
        </Button>
      </form>
    </div>
  );
}
