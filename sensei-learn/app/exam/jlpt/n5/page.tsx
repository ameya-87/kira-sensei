import { AppShell } from "@/components/app/app-shell";

export default function JlptN5MockPage() {
  return (
    <AppShell title="JLPT N5 — Mock exam">
      <p className="-mt-4 mb-8 text-[var(--text-secondary)]">
        Timed sections (vocabulary, grammar, reading, listening) will mirror JLPT
        format. This placeholder shows the exam shell.
      </p>
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-8 text-center">
        <p className="text-5xl font-bold tabular-nums">60:00</p>
        <p className="mt-2 text-sm text-[var(--text-muted)]">Practice timer (not started)</p>
        <button
          type="button"
          disabled
          className="btn-gradient mt-8 cursor-not-allowed rounded-full px-8 py-3 text-sm font-semibold opacity-60"
        >
          Start mock exam (Phase 2)
        </button>
      </div>
    </AppShell>
  );
}
