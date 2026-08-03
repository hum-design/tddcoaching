import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/site";
import { Reveal } from "./Reveal";

/** Detailed client stories: context → intervention → outcome. */
export function CaseStudyLibrary() {
  const [active, setActive] = useState(0);
  const study = CASE_STUDIES[active] ?? CASE_STUDIES[0]!;

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
      <Reveal from="left">
        <div className="flex flex-col gap-3">
          {CASE_STUDIES.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`group rounded-2xl border p-5 text-left transition-all duration-500 ${
                i === active
                  ? "border-rose-gold/60 bg-card shadow-[var(--shadow-soft)]"
                  : "border-border/70 bg-card/40 hover:-translate-y-0.5 hover:border-aqua/40"
              }`}
            >
              <p className="eyebrow text-muted-foreground">Case {String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 font-display text-xl font-semibold leading-snug text-foreground">{c.title}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.who}</p>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal from="right">
        <article key={study.id} className="glass-card h-full animate-rise p-8 sm:p-10">
          <p className="eyebrow text-rose-gold">{study.span}</p>
          <h3 className="mt-4 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            {study.title}
          </h3>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">{study.who}</p>
          <div className="hairline my-7" />
          <dl className="grid gap-6">
            <div>
              <dt className="eyebrow text-emerald-deep">Context</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{study.context}</dd>
            </div>
            <div>
              <dt className="eyebrow text-emerald-deep">Intervention</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {study.intervention}
              </dd>
            </div>
            <div className="rounded-2xl border border-aqua/40 bg-accent/40 p-5">
              <dt className="eyebrow text-emerald-deep">Outcome</dt>
              <dd className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">{study.outcome}</dd>
            </div>
          </dl>
          <p className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
            Details changed to protect privacy
            <ArrowUpRight size={14} className="text-rose-gold" />
          </p>
        </article>
      </Reveal>
    </div>
  );
}
