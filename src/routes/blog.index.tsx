import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, ClosingCta } from "@/components/site/PageParts";
import { Reveal } from "@/components/site/Reveal";
import { BLOG_CATEGORIES, POSTS } from "@/data/site";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "The Journal — Essays on Clarity | The Divine Direction™" },
      {
        name: "description",
        content:
          "Essays by Humaira on clarity, confidence, purpose, identity, relationships, career, mindset, healing and decision making.",
      },
      { property: "og:title", content: "The Journal — The Divine Direction™" },
      { property: "og:description", content: "Writing for people who are self-aware and still stuck." },
    ],
  }),
  component: Blog,
});

function Blog() {
  const [active, setActive] = useState("All");
  const posts = active === "All" ? POSTS : POSTS.filter((p) => p.category === active);

  return (
    <>
      <PageHero
        eyebrow="The journal"
        title={
          <>
            Writing that
            <span className="block italic gold-text">names the thing.</span>
          </>
        }
        intro="Short essays on the patterns underneath confusion — read one, and something usually loosens."
      />

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-10">
        <Reveal className="flex flex-wrap justify-center gap-2.5">
          {["All", ...BLOG_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`rounded-full border px-5 py-2 text-[0.68rem] uppercase tracking-[0.18em] transition-all duration-300 ${
                active === cat
                  ? "border-rose-gold bg-accent/50 text-foreground"
                  : "border-border text-muted-foreground hover:border-aqua"
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {posts.map((post, i) => {
            const slug = (post as { slug?: string }).slug;
            const card = (
              <article className="glass-card flex h-full flex-col p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
                <p className="text-[0.62rem] uppercase tracking-[0.28em] text-rose-gold">{post.category}</p>
                <h2 className="mt-5 font-display text-2xl leading-snug text-foreground">{post.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <p className="mt-auto pt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {post.read} read{slug ? " · Read essay →" : ""}
                </p>
              </article>
            );
            return (
              <Reveal key={post.title} delay={(i % 3) * 80}>
                {slug ? (
                  <Link to="/blog/$slug" params={{ slug }} className="block h-full">
                    {card}
                  </Link>
                ) : (
                  card
                )}
              </Reveal>
            );
          })}
        </div>


        {posts.length === 0 ? (
          <p className="mt-16 text-center text-sm text-muted-foreground">
            No essays in this category yet — new writing lands every week.
          </p>
        ) : null}
      </section>

      <ClosingCta />
      <div className="h-20" />
    </>
  );
}
