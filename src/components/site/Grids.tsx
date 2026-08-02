import { Compass, Heart, Briefcase, Sparkles, RefreshCw, Sunrise, GraduationCap, Users, Flower2 } from "lucide-react";
import { AUDIENCES, OUTCOMES, PAINS } from "@/data/site";
import { Reveal } from "./Reveal";

export function PainGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {PAINS.map((pain, i) => (
        <Reveal key={pain.title} delay={(i % 3) * 80} from="scale">
          <div className="group glass-card structured-card sheen-on-hover h-full p-7">
            <span className="block h-px w-10 [background-image:var(--gradient-gold)] transition-all duration-500 group-hover:w-20" />
            <h3 className="mt-5 font-display text-2xl text-foreground">{pain.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pain.line}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

const audienceIcons = [GraduationCap, Briefcase, Flower2];

export function AudienceGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {AUDIENCES.map((audience, i) => {
        const Icon = audienceIcons[i] ?? Users;
        return (
          <Reveal key={audience.title} delay={i * 90} from="scale">
            <div className="group glass-card structured-card sheen-on-hover h-full p-9">
              <span className="grid h-14 w-14 place-items-center rounded-2xl [background-image:var(--gradient-emerald)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-3">
                <Icon size={22} className="text-primary-foreground" strokeWidth={1.4} />
              </span>
              <h3 className="mt-7 font-display text-3xl text-foreground">{audience.title}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.28em] text-rose-gold">{audience.age}</p>
              <ul className="mt-6 flex flex-col gap-2.5">
                {audience.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-aqua" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

const outcomeIcons = [Compass, Heart, Briefcase, Sparkles, RefreshCw, Sunrise];

export function OutcomeGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {OUTCOMES.map((outcome, i) => {
        const Icon = outcomeIcons[i] ?? Compass;
        return (
          <Reveal key={outcome.title} delay={(i % 3) * 80} from="scale">
            <div className="group glass-card structured-card sheen-on-hover h-full p-8">
              <Icon
                size={22}
                strokeWidth={1.6}
                className="text-aqua transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
              />
              <h3 className="mt-6 font-display text-2xl text-foreground">{outcome.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{outcome.line}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
