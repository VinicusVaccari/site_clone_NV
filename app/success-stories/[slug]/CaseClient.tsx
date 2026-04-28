"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useT } from "@/lib/i18n";
import CTAButton from "@/components/CTAButton";

export default function CaseClient({ slug }: { slug: string }) {
  const t = useT();
  const c = t.cases.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <>
      <section className="pt-36 md:pt-44 pb-20 bg-section-green">
        <div className="container-x max-w-4xl">
          <Link href="/success-stories" className="text-mint text-sm hover:text-accent">
            {t.caseDetail.back}
          </Link>
          <span className="block mt-8 text-mint uppercase tracking-[0.2em] text-xs font-medium">
            {c.category}
          </span>
          <h1 className="mt-4 font-display font-bold text-white text-[36px] leading-[42px] md:text-[56px] md:leading-[62px]">
            {c.title}
          </h1>
          <p className="mt-6 text-muted text-base md:text-lg leading-relaxed">
            {c.description}
          </p>
          <div className="mt-10">
            <CTAButton href="/customer-area/speak-to-a-specialist">
              {t.caseDetail.cta}
            </CTAButton>
          </div>
        </div>
      </section>
      <section className="py-20 bg-deep">
        <div className="container-x max-w-4xl text-muted leading-relaxed space-y-5">
          <p>{t.caseDetail.p1}</p>
          <p>
            {t.caseDetail.p2Before}
            <strong className="text-white">{t.caseDetail.context}</strong>
            {t.caseDetail.contextBody}
            <strong className="text-white">{t.caseDetail.approach}</strong>
            {t.caseDetail.approachBody}
            <strong className="text-white">{t.caseDetail.results}</strong>
            {t.caseDetail.resultsBody}
            <strong className="text-white">{t.caseDetail.nextLabel}</strong>.
          </p>
        </div>
      </section>
    </>
  );
}
