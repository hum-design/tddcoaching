import { ChevronDown } from "lucide-react";
import { DRIFT_TIMELINE } from "@/data/site";
import { Reveal } from "./Reveal";

/** "Is this you?" — how an unnamed question becomes chronic stress over time. */
export function DriftTimeline() {
  return (
    <div className="mx-auto max-w-4xl">
      {DRIFT_TIMELINE.map((item, i) => {
        const intensity = i / (DRIFT_TIMELINE.length - 1);
        return (
          <Reveal key={item.stage} delay={i * 100} from={i % 2 === 0 ? "left" : "right"}>
            <div className="group relative flex items-stretch gap-5">
              <div className="flex flex-col items-center">
                <span
                  className="mt-7 h-3 w-3 shrink-0 rounded-full border border-graphite/40 transition-transform duration-500 group-hover:scale-150"
                  style={{
                    backgroundColor: `color-mix(in oklab, var(--color-rose-gold) ${20 + intensity * 80}%, transparent)`,
                  }}
                />
                {i < DRIFT_TIMELINE.length - 1 ? (
                  <span className="w-px flex-1 bg-gradient-to-b from-graphite/25 to-graphite/10" />
                ) : null}
              </div>

              <div className="mb-4 w-full">
                <div
                  className="rounded-3xl border border-border/80 bg-card/60 p-6 backdrop-blur transition-all duration-500 group-hover:-translate-y-1 group-hover:border-rose-gold/50 sm:p-7"
                  style={{
                    boxShadow: `0 18px 40px -32px color-mix(in oklab, var(--color-graphite) ${30 + intensity * 60}%, transparent)`,
                  }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
                      {item.label}
                    </h3>
                    <span className="eyebrow text-muted-foreground">{item.stage}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.line}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}

      <Reveal delay={120}>
        <div className="mt-2 flex flex-col items-center gap-3 text-center">
          <ChevronDown size={18} className="animate-soft-float text-rose-gold" />
          <p className="max-w-xl font-display text-2xl leading-snug text-foreground sm:text-3xl">
            None of these stages are a character flaw. They are what happens when a question stays
            <span className="italic gold-text"> unnamed.</span>
          </p>
        </div>
      </Reveal>
    </div>
  );
}
