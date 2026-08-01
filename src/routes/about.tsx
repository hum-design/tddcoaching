import { createFileRoute } from "@tanstack/react-router";
import aboutArt from "@/assets/humaira-about.png";
import { PageHero, ClosingCta } from "@/components/site/PageParts";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Humaira — The Divine Direction™" },
      {
        name: "description",
        content:
          "Not a biography — a story. How Humaira went from living behind “I'm fine” to building a diagnostic clarity practice for people who are self-aware and still stuck.",
      },
      { property: "og:title", content: "About Humaira — The Divine Direction™" },
      {
        property: "og:description",
        content: "The story behind a practice built on clarity before advice.",
      },
    ],
  }),
  component: About,
});

const journey = [
  {
    title: "Teaching",
    text: "It began in classrooms. Thousands of students, and the slow realisation that the ones who struggled were rarely lacking ability — they were lacking clarity about who they were.",
  },
  {
    title: "Transformation",
    text: "Then came my own undoing. The season where the roles stopped fitting and “I'm fine” stopped working. I stopped looking for advice and started looking for the root.",
  },
  {
    title: "Coaching",
    text: "I trained — NLP, life coaching, trauma healing — not to collect certificates, but to build a way of listening that finds the thing underneath the thing.",
  },
  {
    title: "Purpose",
    text: "The Divine Direction™ is what came from it: a practice for people who have tried motivation and found it temporary.",
  },
];

const values = [
  { title: "Truth over comfort", text: "I will say the kind thing. I will also say the true thing." },
  { title: "Root over symptom", text: "Fixing the surface guarantees the return of the pattern." },
  { title: "Identity over behaviour", text: "Who you believe you are decides what you consistently do." },
  { title: "Depth over volume", text: "Fewer clients. Deeper work. Real change." },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Humaira"
        title={
          <>
            I know what it feels like
            <span className="block italic gold-text">to lose your own voice.</span>
          </>
        }
        intro="Not a biography. A story about the years I spent guiding everyone else while quietly waiting for my own direction to arrive."
      />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-8 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <img
            src={aboutArt}
            alt="Illustration of Humaira reading and reflecting"
            loading="lazy"
            width={1104}
            height={1408}
            className="mx-auto w-full max-w-sm"
          />
        </Reveal>
        <Reveal delay={120}>
          <p className="font-display text-3xl leading-snug text-foreground sm:text-4xl">
            “I know what it feels like to be the strong one and still feel completely unseen.”
          </p>
          <p className="mt-7 leading-relaxed text-muted-foreground">
            I was capable. Organised. The person everyone came to. And underneath it, exhausted by decisions I kept
            replaying and patterns I kept repeating with different faces.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Nobody gave me the answer. Someone finally asked me the right question — and everything reorganised
            around it. That is the work I do now.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">The journey</p>
          <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">Four seasons.</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {journey.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="glass-card h-full p-8">
                <span className="font-display text-5xl text-aqua/40">0{i + 1}</span>
                <h3 className="mt-6 font-display text-2xl text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border/70 bg-card/40">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <p className="eyebrow">Mission</p>
            <h3 className="mt-5 font-display text-3xl leading-snug text-foreground sm:text-4xl">
              To help people find the root cause of their confusion — and make decisions from truth instead of fear.
            </h3>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Vision</p>
            <h3 className="mt-5 font-display text-3xl leading-snug text-foreground sm:text-4xl">
              A generation that stops performing “I'm fine” and starts living in purpose.
            </h3>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Core values</p>
          <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">What I hold to.</h2>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={(i % 2) * 90}>
              <div className="glass-card h-full p-8">
                <h3 className="font-display text-2xl text-foreground">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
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
