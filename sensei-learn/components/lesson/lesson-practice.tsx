"use client";

import { useState } from "react";

type Exercise = {
  id: string;
  prompt: string;
  options: string[] | null;
  correctAnswer: string;
};

export function LessonPractice({
  exercise,
  requiresAuth,
}: {
  exercise: Exercise;
  requiresAuth: boolean;
}) {
  const [answer, setAnswer] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<{
    isCorrect: boolean;
    explanation?: string | null;
    correctAnswer: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const options = Array.isArray(exercise.options)
    ? (exercise.options as string[])
    : null;

  async function submit(value: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/exercises/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exerciseId: exercise.id, answer: value }),
      });
      const data = await res.json();
      if (res.status === 401) {
        setError("Sign in to save progress and earn XP.");
        setLoading(false);
        return;
      }
      if (!res.ok) {
        setError(data.error ?? "Submit failed");
        setLoading(false);
        return;
      }
      setResult(data);
    } catch {
      setError("Could not submit. Is the database running?");
    } finally {
      setLoading(false);
    }
  }

  function onSubmit() {
    const value = options ? selected : answer.trim();
    if (!value) return;
    if (requiresAuth) {
      void submit(value);
    } else {
      const isCorrect = value === exercise.correctAnswer.trim();
      setResult({
        isCorrect,
        correctAnswer: exercise.correctAnswer,
        explanation: isCorrect ? "Correct! Sign in to track XP." : "Try again or sign in for hints.",
      });
    }
  }

  return (
    <div className="mt-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-indigo-400">
        Practice
      </h2>
      <p className="font-medium">{exercise.prompt}</p>

      {options ? (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                onClick={() => setSelected(opt)}
                className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                  selected === opt
                    ? "border-indigo-400 bg-indigo-500/20"
                    : "border-[var(--border-color)] hover:border-[var(--border-hover)]"
                }`}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <input
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="mt-4 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] px-4 py-3 outline-none focus:border-indigo-500"
          placeholder="Your answer"
        />
      )}

      <button
        type="button"
        onClick={onSubmit}
        disabled={loading || (options ? !selected : !answer.trim())}
        className="btn-gradient mt-4 rounded-xl px-6 py-3 text-sm font-semibold disabled:opacity-50"
      >
        {loading ? "Checking…" : "Check answer"}
      </button>

      {error ? <p className="mt-3 text-sm text-pink-400">{error}</p> : null}
      {result ? (
        <div
          className={`mt-4 rounded-xl border p-4 text-sm ${
            result.isCorrect
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
              : "border-pink-500/30 bg-pink-500/10 text-pink-200"
          }`}
        >
          <p className="font-semibold">{result.isCorrect ? "Correct!" : "Not quite"}</p>
          {!result.isCorrect ? (
            <p className="mt-1">Answer: {result.correctAnswer}</p>
          ) : null}
          {result.explanation ? <p className="mt-2 opacity-90">{result.explanation}</p> : null}
        </div>
      ) : null}
    </div>
  );
}
