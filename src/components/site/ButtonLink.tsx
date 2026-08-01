import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-[0.78rem] uppercase tracking-[0.2em] transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const sizes = {
  md: "px-7 py-3.5",
  sm: "px-5 py-2.5 text-[0.68rem]",
  lg: "px-9 py-4",
} as const;

const variants = {
  solid:
    "text-primary-foreground shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5 [background-image:var(--gradient-emerald)]",
  gold: "text-primary-foreground shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5 [background-image:var(--gradient-gold)]",
  outline:
    "border border-border bg-card/50 text-foreground backdrop-blur hover:border-rose-gold hover:-translate-y-0.5",
  ghost: "text-foreground/80 hover:text-foreground",
} as const;

type CommonProps = {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

export function ButtonLink({
  to,
  href,
  children,
  variant = "solid",
  size = "md",
  className = "",
}: CommonProps & { to?: string; href?: string }) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link to={to ?? "/"} className={cls}>
      {children}
    </Link>
  );
}
