import { ArrowRight } from "lucide-react";
import { JOURNEY } from "@/data/site";
import { Reveal } from "./Reveal";

/** The complete arc: Confusion → Clarity → Confidence → Action → Consistency → Purpose. */
export function ClientJourney() {
  return (
    <div className="relative">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {JOURNEY.map((item, i) => (
          <Reveal key={item.step} delay={i * 90} from="scale">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-border/80 bg-card/60 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-aqua/50 hover:shadow-[var(--shadow-lift)]">
              <span
                aria-hidden
                className="absolute right-5 top-4 font-display text-6xl leading-none text-graphite/10 transition-transform duration-700 group-hover:scale-110"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 [background-image:var(--gradient-emerald)] transition-transform duration-700 group-hover:scale-x-100"
              />
              <p className="eyebrow text-rose-gold">Phase {i + 1}</p>
              <h3 className="mt-3 font-display text-3xl font-semibold text-foreground">{item.step}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.line}</p>
              {i < JOURNEY.length - 1 ? (
                <ArrowRight
                  size={16}
                  className="mt-6 text-aqua transition-transform duration-500 group-hover:translate-x-2"
                />
              ) : (
                <span className="mt-6 block text-xs uppercase tracking-[0.28em] text-emerald-deep">
                  Living in purpose
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center">
          {JOURNEY.map((item, i) => (
            <span key={item.step} className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{item.step}</span>
              {i < JOURNEY.length - 1 ? <span className="h-px w-6 bg-rose-gold/50" /> : null}
            </span>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
