"use client";

import SectionTitle from "@/components/SectionTitle";
import CTAButton from "@/components/CTAButton";
import { useT } from "@/lib/i18n";

export default function OnPage() {
  const t = useT();
  return (
    <section className="pt-36 md:pt-44 pb-28 bg-section-green min-h-screen">
      <div className="container-x max-w-4xl">
        <SectionTitle
          eyebrow={t.onPage.eyebrow}
          title={t.onPage.title}
          align="left"
          className="!mx-0"
        />
        <div className="mt-10 space-y-5 text-muted text-base md:text-lg leading-relaxed">
          <p>{t.onPage.p1}</p>
          <p>{t.onPage.p2}</p>
          <p>
            {t.onPage.p3Before}
            <strong className="text-white">{t.onPage.p3Bold}</strong>
            {t.onPage.p3After}
          </p>
        </div>
        <div className="mt-10">
          <CTAButton href="/customer-area/speak-to-a-specialist">{t.onPage.cta}</CTAButton>
        </div>
      </div>
    </section>
  );
}
