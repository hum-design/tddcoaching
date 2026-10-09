import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageParts";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { TopmateEmbed } from "@/components/site/TopmateEmbed";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { Reveal } from "@/components/site/Reveal";
import { FirstTenMinutes } from "@/components/site/FirstTenMinutes";
import { ClientJourney } from "@/components/site/ClientJourney";
import { ObjectionsAccordion } from "@/components/site/ObjectionsAccordion";

export const Route = createFileRoute("/work-with-me")({
  head: () => ({
    meta: [
      { title: "Work With Me — Book the ₹999 Clarity Compass™" },
      {
        name: "description",
        content:
          "Book the Clarity Compass™ — a 60-minute online session for ₹999 — or explore deeper work: Clarity Breakthrough™, the 21-Day Challenge™, 6 Week Transformation and VIP Mentorship.",
      },
      { property: "og:title", content: "Work With Me — The Divine Direction™" },
      {
        property: "og:description",
        content: "One conversation that names the real thing. ₹999 Clarity Compass™.",
      },
    ],
  }),
  component: WorkWithMe,
});

function WorkWithMe() {
  return (
    <>
      <PageHero
        eyebrow="Work with me"
        title={
          <>
            Start with one
            <span className="block italic gold-text">honest conversation.</span>
          </>
        }
        intro="Every path here begins the same way — with the Clarity Compass™. Sixty minutes to find the root cause and the next right step."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-10">
        <ServicesGrid />
      </section>

      <section className="border-y border-border/70 bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">No mystery</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">
              What happens in the <span className="italic gold-text">first 10 minutes?</span>
            </h2>
            <p className="mt-6 text-muted-foreground">
              Coaching feels vague until someone shows you the room. Here is exactly how a session opens.
            </p>
          </Reveal>
          <div className="mt-14">
            <FirstTenMinutes />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The client journey</p>
          <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">
            Confusion to <span className="italic gold-text">purpose.</span>
          </h2>
        </Reveal>
        <div className="mt-14">
          <ClientJourney />
        </div>
      </section>


      <section id="book" className="border-y border-border/70 bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Booking</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">
              Reserve your Clarity Compass™
            </h2>
            <p className="mt-6 text-muted-foreground">
              Choose a date and time that suits you. You'll receive a confirmation and a short preparation note.
            </p>
          </Reveal>
          <div className="mt-14">
            <BookingForm />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Questions</p>
          <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">Before you book.</h2>
        </Reveal>
        <div className="mt-14">
          <FaqAccordion />
        </div>
        <Reveal className="mx-auto mt-24 max-w-2xl text-center">
          <p className="eyebrow">Honest objections</p>
          <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">
            The ones people <span className="italic gold-text">hesitate to ask.</span>
          </h2>
        </Reveal>
        <div className="mt-14">
          <ObjectionsAccordion />
        </div>
      </section>

    </>
  );
}
