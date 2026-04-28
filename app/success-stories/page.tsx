"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useT } from "@/lib/i18n";
import SectionTitle from "@/components/SectionTitle";

export default function SuccessStoriesPage() {
  const t = useT();
  return (
    <section className="pt-36 md:pt-44 pb-28 bg-deep min-h-screen">
      <div className="container-x">
        <SectionTitle
          eyebrow={t.successStoriesPage.eyebrow}
          title={t.successStoriesPage.title}
        />
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {t.cases.map((c) => (
            <article key={c.slug} className="bg-primary border border-white/5 p-10 flex flex-col">
              <span className="text-mint text-xs uppercase tracking-[0.18em] mb-4">{c.category}</span>
              <h3 className="font-display font-bold text-white text-2xl md:text-3xl leading-snug mb-5">
                {c.title}
              </h3>
              <p className="text-muted flex-1">{c.description}</p>
              <Link
                href={`/success-stories/${c.slug}`}
                className="inline-flex items-center gap-2 text-accent hover:text-accent-hover mt-6 font-medium text-sm"
              >
                {t.successStoriesPage.cta}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
