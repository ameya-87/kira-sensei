import { AppShell } from "@/components/app/app-shell";
import { TutorChat } from "@/components/tutor/tutor-chat";

export default function TutorPage() {
  return (
    <AppShell title="AI Tutor">
      <p className="-mt-4 mb-6 text-[var(--text-secondary)]">
        Japanese cultural sensei persona. Connect{" "}
        <a
          href="https://ollama.com"
          className="text-indigo-400 hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          Ollama
        </a>{" "}
        locally (<code className="rounded bg-white/5 px-1">ollama pull qwen2.5:7b</code>
        ) or set API keys in <code className="rounded bg-white/5 px-1">.env</code>.
      </p>
      <TutorChat />
    </AppShell>
  );
}
