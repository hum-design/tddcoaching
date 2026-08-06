import { useMemo, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { supabase } from "@/integrations/supabase/client";

const TIMES = ["09:00", "11:00", "14:00", "16:30", "19:00", "20:30"];

function nextDays(count: number) {
  const out: { value: string; label: string; day: string }[] = [];
  for (let i = 1; i <= count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    out.push({
      value: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      day: d.toLocaleDateString("en-IN", { weekday: "short" }),
    });
  }
  return out;
}

const field =
  "w-full rounded-2xl border border-border bg-background/70 px-5 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-aqua";

export function BookingForm() {
  const days = useMemo(() => nextDays(10), []);
  const [date, setDate] = useState(days[0]?.value ?? "");
  const [time, setTime] = useState(TIMES[0]!);
  const [done, setDone] = useState(false);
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
      age_group: String(fd.get("age") ?? "").trim().slice(0, 60) || null,
      context: String(fd.get("context") ?? "").trim().slice(0, 1000) || null,
      session_date: date,
      session_time: time,
    };

    if (!payload.name || !payload.email.includes("@") || !payload.whatsapp || !payload.session_date) {
      setError("Please fill in your name, a valid email and your WhatsApp number.");
      setSaving(false);
      return;
    }

    const { error: dbError } = await supabase.from("bookings").insert(payload);
    setSaving(false);
    if (dbError) {
      setError("Something went wrong saving your booking. Please try again or message on WhatsApp.");
      return;
    }
    setDone(true);
  }


  if (done) {
    return (
      <Reveal>
        <div className="glass-card mx-auto max-w-xl px-8 py-16 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full [background-image:var(--gradient-emerald)]">
            <Check size={22} className="text-primary-foreground" />
          </span>
          <h3 className="mt-7 font-display text-3xl text-foreground">Your seat is held.</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Humaira will confirm your Clarity Compass™ on WhatsApp and email, along with the payment link for ₹499
            and a short preparation note.
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.22em] text-rose-gold">
            {date} · {time}
          </p>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal>
      <form className="glass-card mx-auto max-w-3xl p-8 sm:p-12" onSubmit={handleSubmit}>

        <p className="eyebrow">Step one · choose a date</p>
        <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
          {days.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => setDate(d.value)}
              className={`shrink-0 rounded-2xl border px-5 py-4 text-center transition-all duration-300 ${
                date === d.value
                  ? "border-rose-gold bg-accent/50"
                  : "border-border bg-background/50 hover:border-aqua"
              }`}
            >
              <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">{d.day}</span>
              <span className="mt-1 block font-display text-xl text-foreground">{d.label}</span>
            </button>
          ))}
        </div>

        <p className="eyebrow mt-10">Step two · choose a time (IST)</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {TIMES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTime(t)}
              className={`rounded-full border px-6 py-2.5 text-sm transition-all duration-300 ${
                time === t ? "border-rose-gold bg-accent/50 text-foreground" : "border-border text-muted-foreground hover:border-aqua"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <p className="eyebrow mt-10">Step three · your details</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <input required name="name" placeholder="Full name" className={field} />
          <input required type="email" name="email" placeholder="Email address" className={field} />
          <input required name="whatsapp" placeholder="WhatsApp number" className={field} />
          <input name="age" placeholder="Age group (optional)" className={field} />
          <textarea
            name="context"
            rows={4}
            placeholder="In one line — what feels unclear right now?"
            className={`${field} sm:col-span-2`}
          />
        </div>

        {error && <p className="mt-6 text-sm text-destructive">{error}</p>}

        <div className="mt-9 flex flex-wrap items-center justify-between gap-5">
          <p className="text-sm text-muted-foreground">
            Clarity Compass™ · 60 minutes · online · <span className="font-display text-xl gold-text">₹499</span>
          </p>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-full px-9 py-4 text-[0.78rem] uppercase tracking-[0.2em] text-primary-foreground shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] disabled:opacity-60 [background-image:var(--gradient-gold)]"
          >
            {saving && <Loader2 size={15} className="animate-spin" />}
            {saving ? "Reserving…" : "Confirm my session"}
          </button>
        </div>

      </form>
    </Reveal>
  );
}
