import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { BRAND, NAV } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/70 bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full [background-image:var(--gradient-emerald)]">
              <span className="font-display text-lg leading-none text-primary-foreground">D</span>
            </span>
            <span>
              <span className="block font-display text-xl text-foreground">
                The Divine Direction<span className="align-super text-[0.5em] text-rose-gold">™</span>
              </span>
              <span className="text-[0.62rem] tracking-[0.32em] text-muted-foreground uppercase">
                {BRAND.tagline}
              </span>
            </span>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Clarity work with {BRAND.founder} — uncovering the hidden root cause behind confusion, emotional
            overwhelm, and repeated life patterns.
          </p>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Connect</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground">
            <a className="inline-flex items-center gap-3 hover:text-foreground" href={BRAND.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={15} className="shrink-0 text-aqua" /> WhatsApp
            </a>
            <a className="inline-flex items-center gap-3 hover:text-foreground" href={`mailto:${BRAND.email}`}>
              <Mail size={15} className="shrink-0 text-aqua" /> {BRAND.email}
            </a>
            <a className="inline-flex items-center gap-3 hover:text-foreground" href={BRAND.instagram} target="_blank" rel="noreferrer">
              <Instagram size={15} className="shrink-0 text-aqua" /> Instagram
            </a>
            <a className="inline-flex items-center gap-3 hover:text-foreground" href={BRAND.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={15} className="shrink-0 text-aqua" /> LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="hairline" />
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-muted-foreground lg:px-10">
        <span>© {new Date().getFullYear()} The Divine Direction™. All rights reserved.</span>
        <span>Living in Purpose.</span>
      </div>
    </footer>
  );
}
