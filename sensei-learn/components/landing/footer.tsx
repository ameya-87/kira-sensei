import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)] py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 sm:flex-row sm:justify-between lg:px-10">
        <div>
          <Link href="/" className="text-2xl font-extrabold">
            {siteConfig.name}
            <span className="text-indigo-400">.</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-[var(--text-secondary)]">
            {siteConfig.tagline}
          </p>
        </div>
        <nav className="flex flex-wrap gap-8 text-sm text-[var(--text-secondary)]">
          <Link href={siteConfig.links.learn} className="hover:text-white">
            Learn
          </Link>
          <Link href={siteConfig.links.tutor} className="hover:text-white">
            Tutor
          </Link>
          <Link href={siteConfig.links.dashboard} className="hover:text-white">
            Dashboard
          </Link>
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-6 text-center text-sm text-[var(--text-muted)] lg:px-10">
        © {new Date().getFullYear()} {siteConfig.name}. Built with open-source tools.
      </p>
    </footer>
  );
}
