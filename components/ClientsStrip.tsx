"use client";

import { clientLogos } from "@/lib/data";
import { useT } from "@/lib/i18n";

export default function ClientsStrip() {
  const t = useT();
  const doubled = [...clientLogos, ...clientLogos];

  return (
    <section className="py-16 md:py-20 bg-primary border-y border-white/5">
      <div className="container-x">
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
          <div className="shrink-0 lg:max-w-[280px]">
            <span className="inline-block text-mint uppercase tracking-[0.2em] text-xs font-medium mb-3">
              {t.clients.eyebrow}
            </span>
            <h2 className="font-display font-bold text-white text-2xl md:text-3xl leading-tight">
              {t.clients.title}
            </h2>
            <p className="mt-2 text-muted text-sm">{t.clients.subtitle}</p>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-primary to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-primary to-transparent z-10" />
            <div className="flex gap-12 marquee whitespace-nowrap w-max">
              {doubled.map((name, i) => (
                <div
                  key={`${name}-${i}`}
                  className="flex items-center justify-center h-14 px-6 shrink-0"
                >
                  <span className="font-display font-bold text-white/60 hover:text-white text-lg md:text-xl tracking-tight transition-colors">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
