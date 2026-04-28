"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { solutionIcons } from "@/lib/data";
import { useT } from "@/lib/i18n";
import CTAButton from "@/components/CTAButton";

export default function SolutionClient({ slug }: { slug: string }) {
  const t = useT();
  const solution = t.solutions.find((s) => s.slug === slug);
  if (!solution) notFound();

  const Icon = solutionIcons[slug];

  return (
    <>
      <section className="relative pt-36 md:pt-44 pb-20 bg-section-green">
        <div className="container-x relative">
          <Link
            href="/business-units"
            className="text-mint text-sm hover:text-accent inline-flex items-center gap-1 mb-6"
          >
            {t.businessUnitsPage.back}
          </Link>
          <div className="flex items-start gap-6 max-w-3xl">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shrink-0 shadow-glow-green">
              {Icon && <Icon className="w-9 h-9 text-emerald" strokeWidth={1.75} />}
            </div>
            <div>
              <span className="text-mint uppercase tracking-[0.2em] text-xs font-medium">
                {t.businessUnitsPage.unitLabel}
              </span>
              <h1 className="font-display font-bold text-white text-[36px] leading-[42px] md:text-[56px] md:leading-[62px] mt-3">
                {solution.title}
              </h1>
              <p className="mt-5 text-muted text-base md:text-lg leading-relaxed">
                {solution.desc}
              </p>
              <div className="mt-8">
                <CTAButton href="/customer-area/speak-to-a-specialist">
                  {t.header.speakToSpecialist}
                </CTAButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-deep">
        <div className="container-x">
          <h2 className="font-display font-bold text-white text-2xl md:text-3xl mb-10">
            {t.businessUnitsPage.other}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.solutions
              .filter((s) => s.slug !== slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/business-units/${s.slug}`}
                  className="group bg-primary border border-white/10 p-6 hover:border-mint/50 transition-colors flex items-center justify-between gap-4"
                >
                  <span className="font-display font-medium text-white group-hover:text-accent">
                    {s.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-mint group-hover:text-accent" />
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
