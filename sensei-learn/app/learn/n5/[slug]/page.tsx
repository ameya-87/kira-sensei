import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { AppShell } from "@/components/app/app-shell";
import { LessonPractice } from "@/components/lesson/lesson-practice";
import { getLessonBySlug } from "@/lib/curriculum";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function LessonPage({ params }: PageProps) {
  const { slug } = await params;
  const session = await auth();
  const lesson = await getLessonBySlug(slug);
  if (!lesson) notFound();

  const theory = lesson.contents.find((c) => c.type === "theory");
  const exercise = lesson.exercises[0];
  const options = exercise?.options
    ? (exercise.options as string[])
    : null;

  return (
    <AppShell title={lesson.title}>
      <article>
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-indigo-400">
            Theory
          </h2>
          <p className="leading-relaxed text-[var(--text-secondary)]">
            {theory?.body ?? "No theory content yet."}
          </p>
          {lesson.objectives.length > 0 ? (
            <ul className="mt-4 list-inside list-disc text-sm text-[var(--text-muted)]">
              {lesson.objectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          ) : null}
        </section>

        {exercise ? (
          <LessonPractice
            exercise={{
              id: exercise.id,
              prompt: exercise.prompt,
              options,
              correctAnswer: exercise.correctAnswer,
            }}
            requiresAuth={Boolean(session?.user?.id)}
          />
        ) : null}

        {!session?.user ? (
          <p className="mt-4 text-sm text-[var(--text-muted)]">
            <Link href="/login" className="text-indigo-400 hover:underline">
              Sign in
            </Link>{" "}
            to save progress and earn XP.
          </p>
        ) : null}
      </article>
      <Link
        href="/learn"
        className="mt-8 inline-block text-sm font-semibold text-indigo-400 hover:text-indigo-300"
      >
        ← Back to roadmap
      </Link>
    </AppShell>
  );
}
