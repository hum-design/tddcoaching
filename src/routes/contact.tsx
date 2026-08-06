import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Instagram, Linkedin, Loader2, Mail, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/site/PageParts";
import { Reveal } from "@/components/site/Reveal";
import { BRAND } from "@/data/site";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Humaira — The Divine Direction™" },
      {
        name: "description",
        content:
          "Ask a question before you book, or reach Humaira on WhatsApp, email, Instagram or LinkedIn. Every message is answered personally.",
      },
      { property: "og:title", content: "Contact — The Divine Direction™" },
      { property: "og:description", content: "One message is enough to begin." },
    ],
  }),
  component: Contact,
});

const field =
  "w-full rounded-2xl border border-border bg-background/70 px-5 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-aqua";

function Contact() {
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
      whatsapp: String(fd.get("whatsapp") ?? "").trim().slice(0, 30) || null,
      topic: String(fd.get("topic") ?? "").trim().slice(0, 120) || null,
      message: String(fd.get("message") ?? "").trim().slice(0, 2000),
    };

    if (!payload.name || !payload.email.includes("@") || !payload.message) {
      setError("Please add your name, a valid email and a message.");
      setSaving(false);
      return;
    }

    const { error: dbError } = await supabase.from("contact_messages").insert(payload);
    setSaving(false);
    if (dbError) {
      setError("Your message could not be sent. Please try again or reach out on WhatsApp.");
      return;
    }
    setSent(true);
  }


  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            One message
            <span className="block italic gold-text">is enough to begin.</span>
          </>
        }
        intro="Tell me where you are. I read and answer every note myself."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <Reveal>
          {sent ? (
            <div className="glass-card px-8 py-20 text-center">
              <span className="inline-grid h-14 w-14 place-items-center rounded-full [background-image:var(--gradient-emerald)]">
                <Check size={22} className="text-primary-foreground" />
              </span>
              <h2 className="mt-7 font-display text-3xl text-foreground">Message received.</h2>
              <p className="mt-4 text-sm text-muted-foreground">
                You'll hear from Humaira within one working day.
              </p>
            </div>
          ) : (
            <form className="glass-card flex flex-col gap-4 p-8 sm:p-12" onSubmit={handleSubmit}>
              <p className="eyebrow">Write to me</p>
              <div className="mt-2 grid gap-4 sm:grid-cols-2">
                <input required name="name" placeholder="Full name" className={field} />
                <input required type="email" name="email" placeholder="Email address" className={field} />
                <input name="whatsapp" placeholder="WhatsApp number" className={field} />
                <input name="topic" placeholder="What is this about?" className={field} />
              </div>
              <textarea required name="message" rows={5} placeholder="Where are you right now?" className={field} />
              {error && <p className="text-sm text-destructive">{error}</p>}
              <button
                type="submit"
                disabled={saving}
                className="mt-2 inline-flex items-center gap-2 self-start rounded-full px-9 py-4 text-[0.78rem] uppercase tracking-[0.2em] text-primary-foreground transition-all duration-500 hover:-translate-y-0.5 disabled:opacity-60 [background-image:var(--gradient-emerald)]"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                {saving ? "Sending…" : "Send message"}
              </button>

            </form>
          )}
        </Reveal>

        <Reveal delay={120}>
          <div className="glass-card h-full p-8 sm:p-10">
            <p className="eyebrow">Direct</p>
            <div className="mt-7 flex flex-col gap-6">
              {[
                { icon: MessageCircle, label: "WhatsApp", value: "Fastest reply", href: BRAND.whatsapp },
                { icon: Mail, label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}` },
                { icon: Instagram, label: "Instagram", value: "@thedivinedirection", href: BRAND.instagram },
                { icon: Linkedin, label: "LinkedIn", value: "Humaira", href: BRAND.linkedin },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex min-w-0 items-center gap-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border transition-colors duration-500 group-hover:border-rose-gold">
                    <item.icon size={17} strokeWidth={1.4} className="text-aqua" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.62rem] uppercase tracking-[0.26em] text-muted-foreground">
                      {item.label}
                    </span>
                    <span className="block truncate text-sm text-foreground">{item.value}</span>
                  </span>
                </a>
              ))}
            </div>
            <div className="hairline my-9" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Sessions are held online, worldwide. Replies within one working day, Monday to Saturday.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
