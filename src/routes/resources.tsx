import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText, Headphones, Video, Check, Loader2 } from "lucide-react";
import { PageHero, ClosingCta } from "@/components/site/PageParts";
import { Reveal } from "@/components/site/Reveal";
import { RESOURCES } from "@/data/site";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Free Resources — The Divine Direction™" },
      {
        name: "description",
        content:
          "Free clarity tools from Humaira: the Clarity Checklist, reflection questions, essays, videos and podcast conversations.",
      },
      { property: "og:title", content: "Free Resources — The Divine Direction™" },
      { property: "og:description", content: "Start with the Clarity Checklist — 12 questions that reveal where your confusion begins." },
    ],
  }),
  component: Resources,
});

const typeIcon: Record<string, typeof Download> = {
  Download: Download,
  Blog: FileText,
  Video: Video,
  Audio: Headphones,
};

const field =
  "w-full rounded-2xl border border-border bg-background/70 px-5 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-aqua";

function LeadMagnet() {
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (saving) return;
    setError(null);
    setSaving(true);

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? "").trim().slice(0, 100),
      email: String(fd.get("email") ?? "").trim().toLowerCase().slice(0, 255),
      whatsapp: String(fd.get("whatsapp") ?? "").trim().slice(0, 30),
    };

    if (!payload.name || !payload.email.includes("@") || !payload.whatsapp) {
      setError("Please add your name, a valid email and your WhatsApp number.");
      setSaving(false);
      return;
    }

    const { error: dbError } = await supabase.from("checklist_signups").insert(payload);
    setSaving(false);
    if (dbError) {
      setError("We couldn't register your request. Please try again in a moment.");
      return;
    }
    setSent(true);
  }

  return (

    <Reveal>
      <div className="glass-card grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">Free download</p>
          <h2 className="mt-5 font-display text-4xl leading-tight text-foreground sm:text-5xl">
            The Clarity Checklist
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Twelve questions that reveal where your confusion actually begins — not where it shows up. Sent to your
            email and WhatsApp.
          </p>
        </div>
        {sent ? (
          <div className="text-center lg:text-left">
            <span className="inline-grid h-12 w-12 place-items-center rounded-full [background-image:var(--gradient-emerald)]">
              <Check size={20} className="text-primary-foreground" />
            </span>
            <p className="mt-5 font-display text-2xl text-foreground">Request received.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              The checklist will reach your inbox and WhatsApp shortly.
            </p>
          </div>
        ) : (
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input required name="name" placeholder="Your name" className={field} />
            <input required type="email" name="email" placeholder="Email address" className={field} />
            <input required name="whatsapp" placeholder="WhatsApp number" className={field} />
            {error && <p className="text-sm text-destructive">{error}</p>}
            <button
              type="submit"
              disabled={saving}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-[0.78rem] uppercase tracking-[0.2em] text-primary-foreground transition-all duration-500 hover:-translate-y-0.5 disabled:opacity-60 [background-image:var(--gradient-gold)]"
            >
              {saving && <Loader2 size={15} className="animate-spin" />}
              {saving ? "Sending…" : "Send me the checklist"}
            </button>

          </form>
        )}
      </div>
    </Reveal>
  );
}

function Resources() {
  return (
    <>
      <PageHero
        eyebrow="Free resources"
        title={
          <>
            Tools to think
            <span className="block italic gold-text">on paper, not in circles.</span>
          </>
        }
        intro="Begin on your own. These are the same questions I use in the room."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-10">
        <LeadMagnet />
      </section>

      <section className="border-y border-border/70 bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">The library</p>
            <h2 className="mt-5 font-display text-4xl text-foreground sm:text-5xl">Everything, freely given.</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES.map((r, i) => {
              const Icon = typeIcon[r.type] ?? FileText;
              return (
                <Reveal key={r.title} delay={(i % 3) * 80}>
                  <div className="glass-card h-full p-8">
                    <div className="flex items-center justify-between gap-4">
                      <Icon size={20} strokeWidth={1.3} className="shrink-0 text-aqua" />
                      <span className="text-[0.62rem] uppercase tracking-[0.24em] text-rose-gold">{r.type}</span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl leading-snug text-foreground">{r.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.line}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ClosingCta />
      <div className="h-20" />
    </>
  );
}
