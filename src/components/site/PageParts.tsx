import type { ReactNode } from "react";
import floral from "@/assets/floral-accent.png";
import { Reveal } from "./Reveal";
import { FloatingGraphics } from "./FloatingGraphics";
import { ButtonLink } from "./ButtonLink";

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="veil-bg pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <FloatingGraphics />
      <img
        src={floral}
        alt=""
        aria-hidden
        loading="lazy"
        width={1200}
        height={1200}
        className="pointer-events-none absolute -right-24 -top-32 -z-10 w-[26rem] opacity-25 animate-soft-float"
      />
      <div className="mx-auto max-w-4xl px-5 pb-16 pt-20 text-center lg:px-10 lg:pb-24 lg:pt-28">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 font-display text-[2.6rem] leading-[1.05] text-foreground sm:text-6xl">{title}</h1>
          {intro ? (
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {intro}
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 lg:px-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] px-6 py-20 text-center [background-image:var(--gradient-emerald)] sm:px-16">
          <img
            src={floral}
            alt=""
            aria-hidden
            loading="lazy"
            width={1200}
            height={1200}
            className="pointer-events-none absolute -bottom-32 -left-24 w-[28rem] opacity-20 animate-drift-slow"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-primary-foreground/15 animate-spin-slow"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute left-10 top-10 h-24 w-24 rotate-12 border border-primary-foreground/10 animate-drift-reverse"
          />
          <p className="eyebrow text-primary-foreground/70">The first step</p>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl text-primary-foreground sm:text-6xl">
            Your breakthrough begins with one conversation.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-primary-foreground/75">
            The Clarity Compass™ — 60 minutes, online, and honest. You leave knowing what is actually in your way.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink to="/work-with-me" variant="gold" size="lg">
              Book Your Clarity Compass™ · ₹999
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline" size="lg" className="bg-transparent text-primary-foreground">
              Ask a question first
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
