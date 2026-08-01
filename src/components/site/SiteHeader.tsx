import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { NAV, BRAND } from "@/data/site";
import { ButtonLink } from "./ButtonLink";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "border-b border-border/70 bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:px-10">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full [background-image:var(--gradient-emerald)]">
            <span className="font-display text-base leading-none text-primary-foreground">D</span>
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-lg leading-tight text-foreground">
              The Divine Direction<span className="align-super text-[0.5em] text-rose-gold">™</span>
            </span>
            <span className="block text-[0.6rem] tracking-[0.32em] text-muted-foreground uppercase">
              {BRAND.tagline}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-6 xl:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-foreground" }}
                className="text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ButtonLink to="/work-with-me" size="sm" variant="gold" className="hidden sm:inline-flex">
            Book Assessment
          </ButtonLink>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-card/60 text-foreground xl:hidden"
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border/70 bg-background/95 backdrop-blur-xl xl:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-3">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-foreground" }}
                className="border-b border-border/50 py-3 text-sm tracking-[0.1em] text-muted-foreground last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink to="/work-with-me" variant="gold" size="sm" className="mt-4 self-start sm:hidden">
              Book Assessment
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
