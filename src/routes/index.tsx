import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BadgeCheck, GraduationCap, HeartHandshake, Sparkles, Users, ArrowRight } from "lucide-react";
import heroArt from "@/assets/humaira-hero.png";
import floral from "@/assets/floral-accent.png";
import aboutArt from "@/assets/humaira-about.png";
import { Reveal } from "@/components/site/Reveal";
import { FloatingGraphics } from "@/components/site/FloatingGraphics";
import { ButtonLink } from "@/components/site/ButtonLink";
import { ClosingCta } from "@/components/site/PageParts";
import { AudienceGrid, OutcomeGrid, PainGrid } from "@/components/site/Grids";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { TestimonialCarousel } from "@/components/site/TestimonialCarousel";
import { ClientJourney } from "@/components/site/ClientJourney";
import { FirstTenMinutes } from "@/components/site/FirstTenMinutes";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { CREDENTIALS, PHILOSOPHY, POSTS } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Divine Direction™ — You don't need more advice. You need clarity." },
      {
        name: "description",
        content:
          "Humaira, Clarity Architect, helps you uncover the hidden root cause behind confusion, emotional overwhelm, and repeated patterns. Book the ₹999 Clarity Compass™.",
      },
      { property: "og:title", content: "The Divine Direction™ — Living in Purpose." },
      {
        property: "og:description",
        content: "Clarity before advice. Book the ₹999 Clarity Compass™ with Humaira.",
      },
    ],
  }),
  component: Home,
});

const credentialIcons = [BadgeCheck, Award, HeartHandshake, GraduationCap, Users, Sparkles];

function Section({
  eyebrow,
  title,
  intro,
  children,
  id,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-28">
      {title ? (
        <Reveal className="mx-auto max-w-3xl text-center">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 className="mt-5 font-display text-4xl leading-tight text-foreground sm:text-6xl">{title}</h2>
          {intro ? <p className="mt-6 text-base leading-relaxed text-muted-foreground">{intro}</p> : null}
        </Reveal>
      ) : null}
      <div className={title ? "mt-14" : ""}>{children}</div>
    </section>
  );
}

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="veil-bg pointer-events-none absolute inset-0 -z-10" />
        <img
          src={floral}
          alt=""
          aria-hidden
          width={1200}
          height={1200}
          className="pointer-events-none absolute -left-40 top-10 -z-10 w-[34rem] opacity-30 animate-soft-float"
        />
        <FloatingGraphics />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-32 lg:pt-24">
          <div className="animate-rise">
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-3xl font-bold tracking-tight text-emerald-deep sm:text-4xl">
                Humaira
              </span>
              <span className="h-5 w-px bg-graphite/50" />
              <span className="text-sm font-semibold uppercase tracking-[0.26em] text-graphite sm:text-base">
                Clarity Architect
              </span>
            </p>
            <h1 className="mt-7 font-display text-[2.9rem] leading-[1.02] text-foreground sm:text-7xl">
              You don't need more advice.
              <span className="block italic gold-text">You need clarity.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Helping you uncover the hidden root cause behind confusion, emotional overwhelm, and repeated life
              patterns — so you can move forward with confidence.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink to="/work-with-me" size="lg">
                Book Your Clarity Compass™
              </ButtonLink>
              <ButtonLink to="/about" variant="outline" size="lg">
                Watch My Story
              </ButtonLink>
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              60 minutes · online · ₹999
            </p>
          </div>

          <div className="relative animate-veil">
            <div className="absolute inset-6 -z-10 rounded-full bg-aqua/20 blur-3xl animate-pulse-ring" />
            <span className="pointer-events-none absolute inset-0 -z-10 m-auto block aspect-square w-[86%] rounded-full border border-graphite/15 animate-spin-slow" />
            <img
              src={heroArt}
              alt="Illustrated portrait of Humaira, Clarity Architect"
              width={1104}
              height={1408}
              className="mx-auto w-full max-w-md drop-shadow-[0_30px_60px_rgba(0,0,0,0.08)]"
            />
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-border/70 bg-card/50 backdrop-blur">
        <div className="mx-auto grid max-w-7xl gap-y-6 gap-x-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-3 lg:px-10 xl:grid-cols-6">
          {CREDENTIALS.map((item, i) => {
            const Icon = credentialIcons[i] ?? BadgeCheck;
            return (
              <Reveal key={item} delay={i * 60}>
                <div className="flex min-w-0 items-center gap-3">
                  <Icon size={19} strokeWidth={2} className="shrink-0 text-emerald-deep" />
                  <span className="text-[0.74rem] font-semibold uppercase leading-snug tracking-[0.13em] text-foreground">
                    {item}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* PAIN */}
      <Section
        eyebrow="The quiet truth"
        title="Does this feel like your life?"
        intro="You are not broken, lazy, or ungrateful. You are carrying a question no one has helped you name."
      >
        <PainGrid />
      </Section>

      {/* WHY PEOPLE STAY STUCK */}
      <section className="relative overflow-hidden border-y border-border/70 bg-card/40">
        <FloatingGraphics variant="geometric" />
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Why people stay stuck</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-6xl">
              They don't lack motivation.
              <span className="block italic gold-text">They lack clarity.</span>
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-6 lg:grid-cols-4">
            {["Clarity creates confidence.", "Confidence creates action.", "Action creates transformation.", "Transformation becomes your life."].map(
              (step, i) => (
                <Reveal key={step} delay={i * 130} from="scale">
                  <div className="glass-card structured-card sheen-on-hover relative h-full p-8">
                    <span className="font-display text-5xl text-aqua/40">0{i + 1}</span>
                    <p className="mt-6 font-display text-2xl leading-snug text-foreground">{step}</p>
                    {i < 3 ? (
                      <ArrowRight
                        size={18}
                        className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-rose-gold lg:block animate-soft-float"
                      />
                    ) : null}
                  </div>
                </Reveal>
              ),
            )}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <Section
        eyebrow="My philosophy"
        title={
          <>
            I don't coach.
            <span className="block italic gold-text">I diagnose.</span>
          </>
        }
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {PHILOSOPHY.map((row, i) => (
            <Reveal key={row.me} delay={(i % 2) * 90} from={i % 2 === 0 ? "left" : "right"}>
              <div className="glass-card structured-card sheen-on-hover h-full p-8">
                <p className="text-sm text-muted-foreground line-through decoration-rose-gold/50">{row.them}</p>
                <div className="hairline my-5" />
                <p className="font-display text-2xl text-foreground sm:text-3xl">{row.me}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* WHO I HELP */}
      <Section
        eyebrow="Who I help"
        title="People who are self-aware — and still stuck."
        id="who-i-help"
      >
        <AudienceGrid />
      </Section>

      {/* HOW I HELP */}
      <section className="relative overflow-hidden border-y border-border/70">
        <div className="veil-bg pointer-events-none absolute inset-0 -z-10 opacity-60" />
        <FloatingGraphics variant="soft" />
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">How I help</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-6xl">
              The outcome matters more than the method.
            </h2>
            <p className="mt-6 text-muted-foreground">
              The process is mine to hold. This is what you walk away with.
            </p>
          </Reveal>
          <div className="mt-14">
            <OutcomeGrid />
          </div>
        </div>
      </section>

      {/* CLIENT JOURNEY */}
      <Section
        eyebrow="The client journey"
        title="Confusion → Clarity → Confidence → Action → Consistency → Purpose."
        intro="Six phases. Each one only becomes possible because of the one before it."
      >
        <ClientJourney />
      </Section>

      {/* FIRST 10 MINUTES */}
      <section className="relative overflow-hidden border-y border-border/70 bg-card/40">
        <FloatingGraphics variant="geometric" />
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">No mystery</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-6xl">
              What happens in the first 10 minutes?
            </h2>
            <p className="mt-6 text-muted-foreground">
              Coaching sounds vague until someone shows you the room. This is exactly how it begins.
            </p>
          </Reveal>
          <div className="mt-14">
            <FirstTenMinutes />
          </div>
        </div>
      </section>


      {/* SERVICES */}
      <Section eyebrow="Work with me" title="Choose your depth." id="services">
        <ServicesGrid />
      </Section>

      {/* WHY CHOOSE ME */}
      <section className="relative overflow-hidden border-y border-border/70 bg-card/40">
        <FloatingGraphics variant="geometric" />
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <p className="eyebrow">Why choose me</p>
              <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">
                A decade of listening to what people don't say.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                Not a résumé — a practice. Every credential exists to serve one moment: the one where you finally
                see clearly.
              </p>
            </Reveal>
            <div className="relative border-l border-border pl-8">
              {[
                { year: "10+ Years", text: "Teaching, mentoring, and leading rooms of people through change." },
                { year: "2000+", text: "Students mentored across classrooms, workshops, and private practice." },
                { year: "Leadership", text: "Years of guiding teams — where clarity is the difference between motion and progress." },
                { year: "NLP", text: "American Board Certified Neuro-Linguistic Programming Coach." },
                { year: "Life Coaching", text: "International Certified Life Coach, trained in diagnostic questioning." },
                { year: "Trauma Healing", text: "Specialist work with the patterns the body remembers." },
                { year: "Workshops", text: "Live experiences designed for insight, not information." },
                { year: "Master Coach", text: "The standard I hold every session to." },
              ].map((item, i) => (
                <Reveal key={item.year} delay={i * 60} from="right">
                  <div className="group relative pb-9">
                    <span className="absolute -left-[2.28rem] top-1.5 h-2.5 w-2.5 rounded-full bg-rose-gold transition-transform duration-500 group-hover:scale-150" />
                    <p className="font-display text-2xl text-foreground">{item.year}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES */}
      <Section eyebrow="Success stories" title="What clarity actually changes.">
        <TestimonialCarousel />
        <Reveal className="mt-10 text-center">
          <ButtonLink to="/success-stories" variant="outline" size="sm">
            Read more stories
          </ButtonLink>
        </Reveal>
      </Section>

      {/* ABOUT TEASER */}
      <section className="border-y border-border/70 bg-card/40">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-10">
          <Reveal from="left">
            <img
              src={aboutArt}
              alt="Illustration of Humaira reading and reflecting"
              loading="lazy"
              width={1104}
              height={1408}
              className="mx-auto w-full max-w-sm animate-soft-float"
            />
          </Reveal>
          <Reveal delay={120} from="right">
            <p className="eyebrow">About Humaira</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-foreground sm:text-5xl">
              “I know what it feels like to have every answer except your own.”
            </h2>
            <p className="mt-7 leading-relaxed text-muted-foreground">
              I spent years being the capable one — the teacher, the guide, the person others came to. And still,
              privately, I was living behind “I'm fine.” What changed was not more advice. It was one honest
              question that found the root.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              That question became a practice, and the practice became The Divine Direction™.
            </p>
            <div className="mt-9">
              <ButtonLink to="/about" variant="outline" size="sm">
                Read my story
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BLOG */}
      <Section eyebrow="The journal" title="Essays on clarity.">
        <div className="grid gap-6 lg:grid-cols-3">
          {POSTS.slice(0, 3).map((post, i) => (
            <Reveal key={post.title} delay={i * 90} from="scale">
              <Link to="/blog" className="glass-card structured-card sheen-on-hover block h-full p-8">
                <p className="text-[0.66rem] uppercase tracking-[0.28em] text-rose-gold">{post.category}</p>
                <h3 className="mt-5 font-display text-2xl leading-snug text-foreground">{post.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <p className="mt-7 text-xs uppercase tracking-[0.2em] text-muted-foreground">{post.read} read</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section eyebrow="Questions" title="Before you book.">
        <FaqAccordion />
      </Section>

      <ClosingCta />
      <div className="h-20" />
    </>
  );
}
