"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { useT } from "@/lib/i18n";
import SectionTitle from "./SectionTitle";

export default function FAQ() {
  const t = useT();
  const [open, setOpen] = useState(0);

  return (
    <section className="py-20 md:py-28 bg-primary">
      <div className="container-x max-w-4xl">
        <SectionTitle eyebrow={t.faqSection.eyebrow} title={t.faqSection.title} />

        <ul className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {t.faqItems.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                  aria-expanded={isOpen}
                >
                  <span
                    className={clsx(
                      "font-display font-medium text-base md:text-lg transition-colors",
                      isOpen ? "text-accent" : "text-white group-hover:text-mint"
                    )}
                  >
                    {item.q}
                  </span>
                  <ChevronDown
                    className={clsx(
                      "w-5 h-5 shrink-0 transition-transform",
                      isOpen ? "rotate-180 text-accent" : "text-mint"
                    )}
                  />
                </button>
                <div
                  className={clsx(
                    "grid transition-all duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-muted leading-relaxed pr-8">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
