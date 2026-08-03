import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ClosingCta } from "@/components/site/PageParts";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { ObjectionsAccordion } from "@/components/site/ObjectionsAccordion";
import { FirstTenMinutes } from "@/components/site/FirstTenMinutes";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — The Divine Direction™" },
      {
        name: "description",
        content:
          "What clarity coaching is, how it differs from therapy, who it is for, how long change takes, and how online sessions work.",
      },
      { property: "og:title", content: "FAQ — The Divine Direction™" },
      { property: "og:description", content: "Honest answers before you book the Clarity Compass™." },
    ],
  }),
  component: Faq,
});

function Faq() {
  return (
    <>
      <PageHero
        eyebrow="Questions"
        title={
          <>
            Everything you're
            <span className="block italic gold-text">quietly wondering.</span>
          </>
        }
        intro="If your question isn't here, ask it directly — I answer every message myself."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-10">
        <FaqAccordion />
      </section>

      <section className="border-y border-border/70 bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Honest objections</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">
              The questions people <span className="italic gold-text">hesitate to ask.</span>
            </h2>
            <p className="mt-6 text-muted-foreground">
              Nothing here is silly. These are the ones asked in a whisper, so they deserve a straight answer.
            </p>
          </Reveal>
          <div className="mt-14">
            <ObjectionsAccordion />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Before we begin</p>
          <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">
            What happens in the first 10 minutes?
          </h2>
          <p className="mt-6 text-muted-foreground">
            No vagueness. Here is exactly how a Clarity Compass™ session opens.
          </p>
        </Reveal>
        <div className="mt-14">
          <FirstTenMinutes />
        </div>
      </section>

      <ClosingCta />
      <div className="h-20" />
    </>
  );
}
