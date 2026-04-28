"use client";

import Link from "next/link";
import { solutionIcons } from "@/lib/data";
import { useT } from "@/lib/i18n";
import SectionTitle from "@/components/SectionTitle";

export default function BusinessUnitsPage() {
  const t = useT();
  return (
    <section className="pt-36 md:pt-44 pb-28 bg-deep min-h-screen">
      <div className="container-x">
        <SectionTitle
          eyebrow={t.businessUnitsPage.eyebrow}
          title={t.businessUnitsPage.title}
          subtitle={t.businessUnitsPage.subtitle}
        />
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.solutions.map(({ slug, title, desc }) => {
            const Icon = solutionIcons[slug];
            return (
              <Link
                key={slug}
                href={`/business-units/${slug}`}
                className="group bg-primary border border-white/10 p-8 hover:border-mint/50 transition-colors flex flex-col"
              >
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-5 shadow-glow-green">
                  {Icon && <Icon className="w-6 h-6 text-emerald" strokeWidth={1.75} />}
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-2 group-hover:text-accent transition-colors">
                  {title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{desc}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
