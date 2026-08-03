import { Mic2, Award, Radio, Presentation, Newspaper, GraduationCap } from "lucide-react";
import { MEDIA } from "@/data/site";
import { Reveal } from "./Reveal";

const icons: Record<string, typeof Mic2> = {
  Podcast: Radio,
  Workshop: Presentation,
  Interview: Mic2,
  Keynote: Mic2,
  Certification: GraduationCap,
  Press: Newspaper,
};

/** Podcasts, interviews, workshops, certifications and press. */
export function MediaGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {MEDIA.map((item, i) => {
        const Icon = icons[item.type] ?? Award;
        return (
          <Reveal key={item.title} delay={i * 90} from="scale">
            <div className="group relative h-full overflow-hidden rounded-3xl border border-border/80 bg-card/60 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-rose-gold/50 hover:shadow-[var(--shadow-lift)]">
              <span
                aria-hidden
                className="absolute -right-10 -top-10 h-28 w-28 rounded-full border border-aqua/20 transition-transform duration-700 group-hover:scale-125"
              />
              <span className="grid h-12 w-12 place-items-center rounded-2xl [background-image:var(--gradient-emerald)]">
                <Icon size={18} className="text-primary-foreground" />
              </span>
              <p className="eyebrow mt-5 text-rose-gold">{item.type}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{item.outlet}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.line}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
