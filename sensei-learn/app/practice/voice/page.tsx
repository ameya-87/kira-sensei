import { AppShell } from "@/components/app/app-shell";

const scenarios = [
  { title: "Ordering at a café", level: "N5", lines: ["いらっしゃいませ", "コーヒーをください"] },
  { title: "Self-introduction", level: "N5", lines: ["はじめまして", "私の名前は…です"] },
  { title: "Asking directions", level: "N4", lines: ["すみません", "駅はどこですか"] },
];

export default function VoicePracticePage() {
  return (
    <AppShell title="Voice practice">
      <p className="-mt-4 mb-8 text-[var(--text-secondary)]">
        Phase 2 adds Whisper + Piper (or Web Speech API) for speak → correct → reply.
        Pick a scenario to preview the flow.
      </p>
      <ul className="grid gap-4 sm:grid-cols-3">
        {scenarios.map((s) => (
          <li
            key={s.title}
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5"
          >
            <h2 className="font-semibold">{s.title}</h2>
            <p className="mt-1 text-xs text-indigo-400">{s.level}</p>
            <ul className="mt-4 space-y-1 text-sm text-[var(--text-muted)]">
              {s.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <button
              type="button"
              disabled
              className="mt-4 w-full cursor-not-allowed rounded-xl border border-dashed border-[var(--border-color)] py-2 text-sm text-[var(--text-muted)]"
            >
              Start (coming soon)
            </button>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
