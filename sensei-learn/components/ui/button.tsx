import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  children: React.ReactNode;
} & (
  | React.ButtonHTMLAttributes<HTMLButtonElement>
  | React.AnchorHTMLAttributes<HTMLAnchorElement>
);

export function Button({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center gap-3 rounded-full px-9 py-4 text-base font-semibold transition-all duration-300",
    variant === "primary" && "btn-gradient text-white hover:-translate-y-0.5",
    variant === "secondary" &&
      "border border-[var(--border-hover)] bg-transparent hover:border-[var(--accent-primary)] hover:-translate-y-0.5",
    variant === "ghost" && "text-[var(--text-secondary)] hover:text-white",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={styles} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
