import { useEffect, useState } from "react";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";
import { Reveal } from "./Reveal";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(id);
  }, []);

  const active = TESTIMONIALS[index] ?? TESTIMONIALS[0]!;

  return (
    <Reveal>
      <div className="glass-card mx-auto max-w-3xl px-7 py-12 text-center sm:px-14 sm:py-16">
        <Quote size={28} className="mx-auto text-rose-gold" />
        <div className="mt-6 flex justify-center gap-1" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} className="fill-gold text-gold" />
          ))}
        </div>
        <blockquote
          key={index}
          className="mt-7 font-display text-2xl leading-snug text-foreground animate-rise sm:text-4xl"
        >
          “{active.quote}”
        </blockquote>
        <div className="mx-auto mt-9 grid max-w-md grid-cols-2 gap-3 text-left">
          <div className="rounded-2xl border border-border/70 bg-background/50 p-4">
            <p className="eyebrow">Before</p>
            <p className="mt-2 text-sm text-muted-foreground">{active.before}</p>
          </div>
          <div className="rounded-2xl border border-aqua/40 bg-accent/40 p-4">
            <p className="eyebrow">After</p>
            <p className="mt-2 text-sm text-foreground">{active.after}</p>
          </div>
        </div>
        <p className="mt-8 text-xs uppercase tracking-[0.28em] text-muted-foreground">
          {active.name} · {active.context}
        </p>

        <div className="mt-9 flex justify-center gap-2">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.quote}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-10 bg-rose-gold" : "w-4 bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </Reveal>
  );
}
