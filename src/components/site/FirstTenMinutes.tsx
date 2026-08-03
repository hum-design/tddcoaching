import { Clock } from "lucide-react";
import { FIRST_TEN } from "@/data/site";
import { Reveal } from "./Reveal";

/** Demystifies the opening of a session: a minute-by-minute walkthrough. */
export function FirstTenMinutes() {
  return (
    <div className="relative mx-auto max-w-5xl">
      <span
        aria-hidden
        className="pointer-events-none absolute left-[1.35rem] top-6 bottom-6 hidden w-px bg-gradient-to-b from-aqua/50 via-rose-gold/40 to-transparent sm:block"
      />
      <div className="flex flex-col gap-5">
        {FIRST_TEN.map((item, i) => (
          <Reveal key={item.time} delay={i * 110} from="left">
            <div className="group relative flex gap-5 sm:gap-7">
              <span className="relative z-10 mt-1 hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-background text-graphite shadow-[var(--shadow-soft)] transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-rose-gold sm:grid">
                <Clock size={16} className="text-aqua" />
              </span>
              <div className="glass-card sheen-hover w-full p-6 transition-all duration-500 group-hover:-translate-y-1 sm:p-8">
                <p className="eyebrow text-rose-gold">{item.time}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-foreground sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.line}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
