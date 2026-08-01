import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/site";
import { Reveal } from "./Reveal";
import { ButtonLink } from "./ButtonLink";

export function ServicesGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {SERVICES.map((service, i) => (
        <Reveal
          key={service.name}
          delay={i * 70}
          className={service.featured ? "lg:col-span-3" : undefined}
        >
          <div
            className={`glass-card flex h-full flex-col p-8 sm:p-10 ${
              service.featured ? "border-rose-gold/50 lg:flex-row lg:items-center lg:gap-14" : ""
            }`}
          >
            <div className={service.featured ? "lg:flex-1" : ""}>
              {service.featured ? <p className="eyebrow">Start here</p> : null}
              <h3 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">{service.name}</h3>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">{service.duration}</p>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">{service.blurb}</p>
            </div>
            <div className={`mt-8 flex items-center gap-5 ${service.featured ? "lg:mt-0 lg:flex-col lg:items-end" : ""}`}>
              <span className="font-display text-3xl gold-text">{service.price}</span>
              <ButtonLink
                to="/work-with-me"
                variant={service.featured ? "gold" : "outline"}
                size="sm"
              >
                {service.featured ? "Book Now" : "Enquire"} <ArrowUpRight size={14} />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
