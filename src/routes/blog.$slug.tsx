import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ClosingCta } from "@/components/site/PageParts";
import { Reveal } from "@/components/site/Reveal";
import { FloatingGraphics } from "@/components/site/FloatingGraphics";
import { getArticle, type Article } from "@/data/articles";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData, params }) => {
    const a = loaderData?.article;
    if (!a) return {};
    return {
      meta: [
        { title: `${a.title} | The Divine Direction™` },
        { name: "description", content: a.description },
        { property: "og:title", content: a.title },
        { property: "og:description", content: a.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.description,
            keywords: a.tags.join(", "),
            author: { "@type": "Person", name: "Humaira", jobTitle: "Clarity Architect" },
          }),
        },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData() as { article: Article };

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="veil-bg pointer-events-none absolute inset-0 -z-10 opacity-70" />
        <FloatingGraphics />
        <div className="mx-auto max-w-3xl px-5 pb-10 pt-20 lg:px-10 lg:pt-28">
          <Reveal>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={14} /> The Journal
            </Link>
            <p className="eyebrow mt-8 text-rose-gold">
              {article.category} · {article.read} read
            </p>
            <h1 className="mt-5 font-display text-[2.3rem] leading-[1.1] text-foreground sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{article.excerpt}</p>
          </Reveal>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-5 pb-16 lg:px-10">
        <Reveal>
          <blockquote className="glass-card p-8 font-display text-2xl leading-snug italic text-foreground">
            “{article.featuredQuote}”
          </blockquote>
        </Reveal>

        <div className="mt-12 space-y-6">
          {article.blocks.map((block, i) => {
            if (block.kind === "h2") {
              return (
                <h2
                  key={i}
                  className="pt-8 font-display text-3xl leading-snug text-foreground"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.kind === "h3") {
              return (
                <h3 key={i} className="pt-4 font-display text-xl font-semibold text-emerald-deep">
                  {block.text}
                </h3>
              );
            }
            if (block.kind === "quote") {
              return (
                <p
                  key={i}
                  className="border-l-2 border-rose-gold pl-6 font-display text-xl italic leading-relaxed text-foreground"
                >
                  {block.text}
                </p>
              );
            }
            if (block.kind === "list") {
              return (
                <ul key={i} className="space-y-3 pl-1">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-relaxed text-muted-foreground">
                      <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="text-base leading-[1.9] text-muted-foreground sm:text-[1.05rem]">
                {block.text}
              </p>
            );
          })}
        </div>

        <Reveal className="mt-14">
          <div className="glass-card p-8 text-center">
            <p className="eyebrow text-rose-gold">✦ If this feels familiar…</p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              You don't have to figure everything out alone. Sometimes you don't need more advice. You need a space
              where you can slow down, ask the honest questions, and understand what is actually keeping you stuck.
            </p>
            <p className="mt-5 font-display text-2xl text-foreground">The first step is clarity.</p>
            <p className="mt-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">
              The Divine Direction™ — Living in Purpose.
            </p>
            <Link
              to="/work-with-me"
              className="mt-8 inline-flex items-center justify-center rounded-full px-9 py-4 text-[0.78rem] uppercase tracking-[0.2em] text-primary-foreground shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] [background-image:var(--gradient-gold)]"
            >
              Explore Clarity Compass™ →
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-wrap gap-2.5">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-4 py-1.5 text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>

      <ClosingCta />
      <div className="h-20" />
    </>
  );
}
