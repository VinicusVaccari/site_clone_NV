"use client";

import { partners } from "@/lib/data";
import { useT } from "@/lib/i18n";
import SectionTitle from "./SectionTitle";

export default function PartnersGrid() {
  const t = useT();
  return (
    <section className="py-20 md:py-28 bg-primary">
      <div className="container-x">
        <SectionTitle
          eyebrow={t.partnersSection.eyebrow}
          title={t.partnersSection.title}
          subtitle={t.partnersSection.subtitle}
        />

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {partners.map((p) => (
            <div
              key={p}
              className="bg-white rounded-sm h-24 flex items-center justify-center px-4 hover:shadow-glow-green transition-shadow"
            >
              <span className="font-display font-bold text-primary text-base md:text-lg text-center">
                {p}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="text-center font-display font-bold text-white text-2xl md:text-3xl mb-10">
            {t.partnersSection.certificationsTitle}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {t.certifications.map((c) => (
              <div
                key={c.title}
                className="bg-deep border border-mint/20 p-6 text-center hover:border-mint/60 transition-colors"
              >
                <p className="font-display font-bold text-accent text-xl">{c.title}</p>
                <p className="text-muted text-sm mt-2 leading-snug">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
