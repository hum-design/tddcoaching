import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ClosingCta } from "@/components/site/PageParts";
import { MediaGrid } from "@/components/site/MediaGrid";
import { Reveal } from "@/components/site/Reveal";
import { CREDENTIALS } from "@/data/site";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media & Speaking — The Divine Direction™" },
      {
        name: "description",
        content:
          "Podcasts, interviews, keynotes, workshops, certifications and press featuring Humaira, Clarity Architect at The Divine Direction™.",
      },
      { property: "og:title", content: "Media & Speaking — The Divine Direction™" },
      {
        property: "og:description",
        content: "Stages, studios and classrooms where the clarity work is shared.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Media,
});

function Media() {
  return (
    <>
      <PageHero
        eyebrow="Media & speaking"
        title={
          <>
            Stages, studios,
            <span className="block italic gold-text">and classrooms.</span>
          </>
        }
        intro="Conversations, keynotes and workshops on clarity, identity and the decisions that shape a life. For bookings, use the contact page."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-10">
        <MediaGrid />
      </section>

      <section className="border-y border-border/70 bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Credentials</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">Training behind the work.</h2>
          </Reveal>
          <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
            {CREDENTIALS.map((c, i) => (
              <Reveal key={c} delay={i * 70} from="scale">
                <span className="inline-flex rounded-full border border-border bg-background/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-deep transition-all duration-500 hover:-translate-y-0.5 hover:border-rose-gold">
                  {c}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
      <div className="h-20" />
    </>
  );
}
