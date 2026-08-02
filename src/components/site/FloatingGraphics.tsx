import floral from "@/assets/floral-accent.png";

/**
 * Decorative floating graphics layer: soft floral washes plus quiet geometric
 * line-work (rings, grids, bars) that give sections a structured, grounded feel.
 */
export function FloatingGraphics({
  variant = "default",
}: {
  variant?: "default" | "geometric" | "soft";
}) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {variant !== "geometric" ? (
        <>
          <img
            src={floral}
            alt=""
            loading="lazy"
            width={1200}
            height={1200}
            className="absolute -left-32 -top-24 w-[24rem] opacity-[0.18] animate-drift-slow"
          />
          <img
            src={floral}
            alt=""
            loading="lazy"
            width={1200}
            height={1200}
            className="absolute -bottom-40 -right-28 w-[28rem] opacity-[0.14] animate-drift-reverse"
          />
        </>
      ) : null}

      {variant !== "soft" ? (
        <>
          {/* Concentric rings */}
          <div className="absolute -right-24 top-16 h-72 w-72 rounded-full border border-graphite/15 animate-spin-slow">
            <span className="absolute inset-8 rounded-full border border-aqua/25" />
            <span className="absolute inset-20 rounded-full border border-rose-gold/25" />
          </div>
          {/* Pulsing halo */}
          <span className="absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2 rounded-full border border-aqua/30 animate-pulse-ring" />
          {/* Vertical rule bars */}
          <div className="absolute bottom-10 left-10 flex items-end gap-2 opacity-40">
            {[26, 44, 18, 60, 32].map((h, i) => (
              <span
                key={h}
                style={{ height: `${h}px`, animationDelay: `${i * 420}ms` }}
                className="w-px bg-graphite/40 animate-soft-float"
              />
            ))}
          </div>
          {/* Square outline */}
          <span className="absolute right-16 bottom-24 block h-16 w-16 rotate-12 border border-graphite/20 animate-drift-reverse" />
        </>
      ) : null}
    </div>
  );
}
