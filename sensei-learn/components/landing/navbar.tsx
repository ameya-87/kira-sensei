import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#features", label: "Features" },
  { href: "#languages", label: "Languages" },
  { href: "#roadmap", label: "Roadmap" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-[var(--bg-primary)]/80 backdrop-blur-xl transition-colors">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="text-2xl font-extrabold tracking-tight">
          {siteConfig.name}
          <span className="text-indigo-400">.</span>
        </Link>
        <ul className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-[var(--text-secondary)] transition hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-sm font-medium text-[var(--text-secondary)] hover:text-white sm:inline"
          >
            Sign in
          </Link>
          <Button href={siteConfig.links.dashboard} className="!px-6 !py-3 text-sm">
            Start learning
          </Button>
        </div>
      </nav>
    </header>
  );
}
