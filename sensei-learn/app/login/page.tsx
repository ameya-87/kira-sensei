import { Suspense } from "react";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { Background } from "@/components/landing/background";

export default function LoginPage() {
  return (
    <>
      <Background />
      <div className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
        <Link href="/" className="mb-10 text-2xl font-extrabold">
          Kira Sensei<span className="text-indigo-400">.</span>
        </Link>
        <Suspense fallback={<p className="text-[var(--text-muted)]">Loading…</p>}>
          <AuthForm />
        </Suspense>
        <p className="mt-8 text-center text-sm text-[var(--text-muted)]">
          Free accounts · progress saved to your database
        </p>
      </div>
    </>
  );
}
