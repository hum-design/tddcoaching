import { ExternalLink } from "lucide-react";

const TOPMATE_URL = "https://topmate.io/humaira_b/1847734?embed=true";
const TOPMATE_OPEN = "https://topmate.io/humaira_b/1847734";

export function TopmateEmbed() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="glass-card overflow-hidden p-2 sm:p-3">
        <iframe
          src={TOPMATE_URL}
          title="Book a session with Humaira on Topmate"
          className="h-[720px] w-full rounded-[1.15rem] border-0 bg-background"
          loading="lazy"
        />
      </div>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Having trouble with the calendar?{" "}
        <a
          href={TOPMATE_OPEN}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-emerald-deep underline decoration-rose-gold/50 underline-offset-4 transition-colors hover:text-foreground"
        >
          Open the booking page in a new tab
          <ExternalLink size={14} className="inline" />
        </a>
      </p>
    </div>
  );
}
