import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { OBJECTIONS } from "@/data/site";
import { Reveal } from "./Reveal";

/** The questions people hesitate to ask out loud. */
export function ObjectionsAccordion() {
  return (
    <Reveal>
      <Accordion.Root type="single" collapsible className="mx-auto flex max-w-3xl flex-col gap-4">
        {OBJECTIONS.map((item) => (
          <Accordion.Item
            key={item.q}
            value={item.q}
            className="glass-card overflow-hidden px-2 transition-colors duration-500 data-[state=open]:border-rose-gold/50"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 px-5 py-6 text-left">
                <span className="font-display text-xl font-semibold text-foreground sm:text-2xl">{item.q}</span>
                <Plus
                  size={18}
                  className="shrink-0 text-rose-gold transition-transform duration-500 group-data-[state=open]:rotate-45"
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <p className="px-5 pb-7 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.a}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Reveal>
  );
}
