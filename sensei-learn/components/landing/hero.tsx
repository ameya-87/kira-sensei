import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-28 pb-20 text-center lg:px-10">
      <div className="section-tag mb-10 inline-flex items-center gap-2.5">
        <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-400" />
        Japanese-first · JLPT-ready · AI-powered
      </div>
      <h1 className="max-w-5xl text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
        <span className="block">Learn Japanese</span>
        <span className="block gradient-text">with your AI Kira Sensei</span>
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl">
        {siteConfig.description} Structured roadmaps, writing practice for kana
        and kanji, exam prep, and conversation—all in one place.
      </p>
      <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
        <Button href={siteConfig.links.learn}>Start N5 roadmap</Button>
        <Button href={siteConfig.links.tutor} variant="secondary">
          Meet your tutor
        </Button>
      </div>
      <dl className="mt-20 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-16">
        {[
          { value: "N5→N2", label: "JLPT-aligned paths" },
          { value: "4", label: "Practice modes" },
          { value: "$0", label: "Open-source stack" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <dt className="gradient-text text-4xl font-extrabold sm:text-5xl">
              {stat.value}
            </dt>
            <dd className="mt-2 text-sm font-medium text-[var(--text-muted)]">
              {stat.label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
