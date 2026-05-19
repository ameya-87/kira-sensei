import Link from "next/link";
import { languages, siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function Languages() {
  return (
    <section id="languages" className="bg-[var(--bg-secondary)] py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <header className="mb-16 text-center">
          <span className="section-tag">Languages</span>
          <h2 className="mt-6 text-4xl font-extrabold sm:text-5xl">
            Japanese <em className="gradient-text font-serif italic">now</em>, more soon
          </h2>
        </header>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {languages.map((lang) => (
            <li
              key={lang.code}
              className="japanese-card group relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] p-6"
            >
              <div
                className={`mb-6 h-24 rounded-xl bg-gradient-to-br ${lang.gradient} opacity-80 transition group-hover:opacity-100`}
              />
              <h3 className="text-xl font-bold">{lang.name}</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{lang.exam}</p>
              {lang.status === "available" ? (
                <Link
                  href={siteConfig.links.learn}
                  className="mt-4 inline-block text-sm font-semibold text-[var(--accent-secondary)] hover:text-white"
                >
                  Start learning →
                </Link>
              ) : (
                <span className="mt-4 inline-block text-sm font-medium text-[var(--text-muted)]">
                  Coming soon
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function RoadmapCta() {
  return (
    <section id="roadmap" className="py-28 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <span className="section-tag">Ready?</span>
        <h2 className="mt-6 text-4xl font-extrabold sm:text-5xl">
          Your first lesson is <em className="gradient-text font-serif italic">free</em>
        </h2>
        <p className="mt-6 text-lg text-[var(--text-secondary)]">
          No credit card. Run locally with Docker and Ollama, or use free API tiers
          when you deploy.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href={siteConfig.links.dashboard}>Open dashboard</Button>
          <Button href={siteConfig.links.tutor} variant="secondary">
            Try AI tutor
          </Button>
        </div>
      </div>
    </section>
  );
}
