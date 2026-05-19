"use client";

import { FormEvent, useState } from "react";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "assistant"; content: string };

export function TutorChat() {
  const [level, setLevel] = useState("N5");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [offline, setOffline] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || isLoading) return;

    const userMessage: Message = { role: "user", content: text };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);
    setOffline(false);

    try {
      const res = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level, messages: nextMessages }),
      });
      const data = (await res.json()) as { reply: string; offline?: boolean };
      setOffline(Boolean(data.offline));
      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            "Could not reach the tutor API. Start the dev server and Ollama, or check .env.local.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex h-[min(70vh,640px)] flex-col rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
      <div className="flex items-center justify-between border-b border-[var(--border-color)] px-4 py-3">
        <p className="text-sm text-[var(--text-secondary)]">
          Kira 先生 mode · JLPT{" "}
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-md border border-[var(--border-color)] bg-[var(--bg-tertiary)] px-2 py-1 text-white"
          >
            {["N5", "N4", "N3", "N2"].map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </p>
        {offline ? (
          <span className="text-xs text-amber-400">Demo fallback (Ollama offline)</span>
        ) : null}
      </div>
      <ul className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <li className="text-center text-sm text-[var(--text-muted)]">
            Try: 「Explain は vs が simply」 or 「Teach me to order coffee in
            Japanese」
          </li>
        ) : null}
        {messages.map((m, i) => (
          <li
            key={`${m.role}-${i}`}
            className={cn(
              "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
              m.role === "user"
                ? "ml-auto bg-indigo-600/30 text-white"
                : "bg-[var(--bg-tertiary)] text-[var(--text-secondary)]",
            )}
          >
            {m.content}
          </li>
        ))}
        {isLoading ? (
          <li className="text-sm text-[var(--text-muted)]">Kira Sensei is thinking…</li>
        ) : null}
      </ul>
      <form
        onSubmit={onSubmit}
        className="flex gap-2 border-t border-[var(--border-color)] p-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message Kira Sensei…"
          className="flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] px-4 py-3 text-sm outline-none focus:border-indigo-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="btn-gradient rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
