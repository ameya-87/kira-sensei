import { features } from "@/lib/site";

export function Features() {
  return (
    <section id="features" className="py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <header className="mb-20 max-w-3xl">
          <span className="section-tag">What you get</span>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Everything to go from <em className="gradient-text font-serif italic">zero</em> to exam-ready
          </h2>
        </header>
        <ul className="divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
          {features.map((feature) => (
            <li
              key={feature.number}
              className="grid gap-6 py-12 transition hover:pl-4 md:grid-cols-[5rem_1fr] md:gap-10 lg:py-14"
            >
              <span className="text-sm font-semibold text-[var(--text-muted)]">
                {feature.number}
              </span>
              <div>
                <h3 className="text-2xl font-bold sm:text-3xl">{feature.title}</h3>
                <p className="mt-3 max-w-2xl text-[var(--text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-3">
                  {feature.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
