import { createFileRoute } from "@tanstack/react-router";
import { Play, Star } from "lucide-react";
import { PageHero, ClosingCta } from "@/components/site/PageParts";
import { TestimonialCarousel } from "@/components/site/TestimonialCarousel";
import { Reveal } from "@/components/site/Reveal";
import { CaseStudyLibrary } from "@/components/site/CaseStudyLibrary";
import { TESTIMONIALS } from "@/data/site";

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Success Stories — The Divine Direction™" },
      {
        name: "description",
        content:
          "Real transformations from clarity work with Humaira: from overthinking to decision, from lost to direction, from performing to at home in yourself.",
      },
      { property: "og:title", content: "Success Stories — The Divine Direction™" },
      { property: "og:description", content: "What changes when the root cause finally becomes visible." },
    ],
  }),
  component: SuccessStories,
});

function SuccessStories() {
  return (
    <>
      <PageHero
        eyebrow="Success stories"
        title={
          <>
            The moment it
            <span className="block italic gold-text">finally made sense.</span>
          </>
        }
        intro="Every story here started the same way — someone quietly convinced they were the problem."
      />

      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-10">
        <TestimonialCarousel />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.quote} delay={i * 90}>
              <div className="glass-card flex h-full flex-col p-8">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={13} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-6 font-display text-2xl leading-snug text-foreground">“{t.quote}”</p>
                <div className="hairline my-6" />
                <div className="grid gap-3 text-sm">
                  <p className="text-muted-foreground">
                    <span className="eyebrow block">Before</span>
                    {t.before}
                  </p>
                  <p className="text-foreground">
                    <span className="eyebrow block">After</span>
                    {t.after}
                  </p>
                </div>
                <p className="mt-auto pt-7 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  {t.name} · {t.context}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border/70 bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Case study library</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">
              Five stories, <span className="italic gold-text">in full.</span>
            </h2>
            <p className="mt-6 text-muted-foreground">
              Context, intervention and outcome — so you can see how the work actually moves. Names and details
              are changed; the patterns are not.
            </p>
          </Reveal>
          <div className="mt-14">
            <CaseStudyLibrary />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10">

        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Video stories</p>
          <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">In their own voice.</h2>
          <p className="mt-6 text-muted-foreground">
            Video testimonials will appear here — these placeholders are ready to be replaced.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {["Career clarity", "Identity reset", "Relationship pattern"].map((label, i) => (
            <Reveal key={label} delay={i * 90}>
              <div className="glass-card group flex aspect-[4/3] flex-col items-center justify-center gap-5 p-8 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full [background-image:var(--gradient-emerald)] transition-transform duration-500 group-hover:scale-110">
                  <Play size={20} className="translate-x-0.5 text-primary-foreground" />
                </span>
                <p className="font-display text-2xl text-foreground">{label}</p>
                <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Video placeholder</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ClosingCta />
      <div className="h-20" />
    </>
  );
}
