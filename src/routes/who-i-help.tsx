import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ClosingCta } from "@/components/site/PageParts";
import { AudienceGrid, OutcomeGrid, PainGrid } from "@/components/site/Grids";
import { Reveal } from "@/components/site/Reveal";
import { DriftTimeline } from "@/components/site/DriftTimeline";
import { ClientJourney } from "@/components/site/ClientJourney";

export const Route = createFileRoute("/who-i-help")({
  head: () => ({
    meta: [
      { title: "Who I Help — The Divine Direction™" },
      {
        name: "description",
        content:
          "Young adults choosing a direction, professionals facing burnout and hard decisions, and women navigating identity, relationships and emotional overwhelm.",
      },
      { property: "og:title", content: "Who I Help — The Divine Direction™" },
      {
        property: "og:description",
        content: "For people who are self-aware, capable — and still stuck.",
      },
    ],
  }),
  component: WhoIHelp,
});

function WhoIHelp() {
  return (
    <>
      <PageHero
        eyebrow="Who I help"
        title={
          <>
            Capable people
            <span className="block italic gold-text">carrying an unnamed question.</span>
          </>
        }
        intro="If you have already read the books, taken the advice, and made the plan — and something still doesn't move — you are exactly who this work is for."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-10">
        <AudienceGrid />
      </section>

      <section className="border-y border-border/70 bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Sound familiar?</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">Does this feel like your life?</h2>
          </Reveal>
          <div className="mt-14">
            <PainGrid />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Is this you?</p>
          <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">
            How confusion becomes <span className="italic gold-text">chronic stress.</span>
          </h2>
          <p className="mt-6 text-muted-foreground">
            Nobody arrives at burnout suddenly. It happens in stages — and every stage looks reasonable from
            the inside. See where you currently are.
          </p>
        </Reveal>
        <div className="mt-14">
          <DriftTimeline />
        </div>
      </section>

      <section className="border-y border-border/70 bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">The client journey</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">
              Confusion to <span className="italic gold-text">purpose.</span>
            </h2>
            <p className="mt-6 text-muted-foreground">
              The full arc of the work — each phase makes the next one possible.
            </p>
          </Reveal>
          <div className="mt-14">
            <ClientJourney />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">What changes</p>
          <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">The clarity you leave with.</h2>
        </Reveal>
        <div className="mt-14">
          <OutcomeGrid />
        </div>
      </section>


      <ClosingCta />
      <div className="h-20" />
    </>
  );
}
