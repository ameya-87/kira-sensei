import { AppShell } from "@/components/app/app-shell";
import { WritingCanvas } from "@/components/practice/writing-canvas";

export default function WritingPracticePage() {
  return (
    <AppShell title="Writing practice">
      <p className="-mt-4 mb-6 text-[var(--text-secondary)]">
        Trace the character on the canvas. Stroke-order AI feedback comes in Phase 2;
        for now, practice muscle memory.
      </p>
      <WritingCanvas />
    </AppShell>
  );
}
