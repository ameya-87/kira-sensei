import Link from "next/link";
import { auth } from "@/auth";
import { AppShell } from "@/components/app/app-shell";
import { getUserDashboard } from "@/lib/curriculum";
import { siteConfig } from "@/lib/site";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id;

  let profile = null;
  let attempts: Awaited<ReturnType<typeof getUserDashboard>>["attempts"] = [];
  let correctCount = 0;

  if (userId) {
    try {
      const data = await getUserDashboard(userId);
      profile = data.profile;
      attempts = data.attempts;
      correctCount = data.correctCount;
    } catch {
      // DB offline
    }
  }

  const cards = [
    {
      title: "Continue N5 roadmap",
      description: profile
        ? `${profile.targetLevel} track · ${profile.dailyGoal} min/day goal`
        : "Structured hiragana → grammar path",
      href: siteConfig.links.learn,
      cta: "Open lessons",
    },
    {
      title: "AI Tutor",
      description: "Ask grammar, culture, or practice keigo",
      href: siteConfig.links.tutor,
      cta: "Open chat",
    },
    {
      title: "Writing practice",
      description: "Draw hiragana, katakana, and kanji",
      href: siteConfig.links.writing,
      cta: "Practice",
    },
    {
      title: "JLPT N5 mock",
      description: `${correctCount} correct answers logged`,
      href: siteConfig.links.exam,
      cta: "Start mock",
    },
  ];

  return (
    <AppShell title={`Welcome${session?.user?.name ? `, ${session.user.name}` : ""}`}>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
        <div>
          <p className="text-sm text-[var(--text-muted)]">Today&apos;s goal</p>
          <p className="mt-1 text-2xl font-bold">
            {profile?.dailyGoal ?? 15} minutes · {profile?.targetLevel ?? "N5"} track
          </p>
        </div>
        <dl className="flex gap-8 text-center">
          <div>
            <dt className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
              Streak
            </dt>
            <dd className="gradient-text text-2xl font-bold">{profile?.streak ?? 0}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-[var(--text-muted)]">
              XP
            </dt>
            <dd className="gradient-text text-2xl font-bold">{profile?.xp ?? 0}</dd>
          </div>
        </dl>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <li
            key={card.title}
            className="japanese-card rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6"
          >
            <h2 className="text-lg font-semibold">{card.title}</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{card.description}</p>
            <Link
              href={card.href}
              className="mt-4 inline-block text-sm font-semibold text-[var(--accent-secondary)] hover:text-white"
            >
              {card.cta} →
            </Link>
          </li>
        ))}
      </ul>

      {attempts.length > 0 ? (
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold">Recent practice</h2>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {attempts.map((a) => (
              <li
                key={a.id}
                className="flex justify-between rounded-lg border border-[var(--border-color)] px-4 py-2"
              >
                <span>{a.exercise.lesson.title}</span>
                <span className={a.isCorrect ? "text-emerald-400" : "text-pink-400"}>
                  {a.isCorrect ? "Correct" : "Review"}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </AppShell>
  );
}
