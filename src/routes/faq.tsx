import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ClosingCta } from "@/components/site/PageParts";
import { FaqAccordion } from "@/components/site/FaqAccordion";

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

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-10">
        <FaqAccordion />
      </section>

      <ClosingCta />
      <div className="h-20" />
    </>
  );
}
