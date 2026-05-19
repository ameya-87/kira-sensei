import Link from "next/link";
import { AppShell } from "@/components/app/app-shell";
import { getN5Roadmap } from "@/lib/curriculum";

export default async function LearnPage() {
  const roadmap = await getN5Roadmap();

  return (
    <AppShell title="Learn — JLPT N5 Roadmap">
      <p className="-mt-4 mb-8 text-[var(--text-secondary)]">
        {roadmap
          ? roadmap.title
          : "Database offline — start Postgres and run npm run db:seed"}
      </p>
      {roadmap ? (
        <ol className="space-y-8">
          {roadmap.units.map((unit, index) => (
            <li
              key={unit.id}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6"
            >
              <h2 className="text-lg font-semibold">
                {index + 1}. {unit.title}
              </h2>
              <ul className="mt-4 space-y-2">
                {unit.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <Link
                      href={`/learn/n5/${lesson.slug}`}
                      className="flex items-center justify-between rounded-xl border border-transparent px-4 py-3 transition hover:border-[var(--border-hover)] hover:bg-white/5"
                    >
                      <span>{lesson.title}</span>
                      <span className="text-sm text-[var(--text-muted)]">Lesson</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      ) : (
        <p className="rounded-xl border border-dashed border-[var(--border-color)] p-8 text-center text-[var(--text-muted)]">
          Run: <code className="text-indigo-300">npm run db:up && npm run db:push && npm run db:seed</code>
        </p>
      )}
    </AppShell>
  );
}
