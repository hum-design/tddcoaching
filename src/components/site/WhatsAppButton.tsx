import { MessageCircle } from "lucide-react";
import { BRAND } from "@/data/site";

export function WhatsAppButton() {
  return (
    <a
      href={BRAND.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-5 z-50 grid h-14 w-14 place-items-center rounded-full text-primary-foreground shadow-[var(--shadow-lift)] transition-transform duration-500 hover:-translate-y-1 [background-image:var(--gradient-emerald)]"
    >
      <MessageCircle size={22} />
      <span className="absolute inset-0 -z-10 rounded-full bg-aqua/40 animate-pulse-ring" />
    </a>
  );
}
