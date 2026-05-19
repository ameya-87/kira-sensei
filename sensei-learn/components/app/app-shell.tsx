"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const nav = [
  { href: siteConfig.links.dashboard, label: "Dashboard" },
  { href: siteConfig.links.learn, label: "Learn" },
  { href: siteConfig.links.tutor, label: "Tutor" },
  { href: siteConfig.links.writing, label: "Writing" },
  { href: siteConfig.links.voice, label: "Voice" },
];

export function AppShell({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <header className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="text-xl font-extrabold">
            {siteConfig.name}
            <span className="text-indigo-400">.</span>
          </Link>
          <nav className="flex flex-wrap items-center gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            {session?.user ? (
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-full px-3 py-2 text-sm font-medium text-[var(--text-muted)] hover:text-white"
              >
                Sign out
              </button>
            ) : (
              <Link
                href="/login"
                className="rounded-full px-3 py-2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
              >
                Sign in
              </Link>
            )}
          </nav>
        </div>
      </header>
      <main className={cn("mx-auto max-w-6xl px-6 py-10", className)}>
        <h1 className="mb-8 text-3xl font-bold tracking-tight">{title}</h1>
        {children}
      </main>
    </div>
  );
}
