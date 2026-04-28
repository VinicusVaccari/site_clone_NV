"use client";

import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import { useT } from "@/lib/i18n";

export default function NotFound() {
  const t = useT();
  return (
    <section className="pt-44 pb-28 bg-deep min-h-screen flex items-center">
      <div className="container-x text-center">
        <p className="text-mint uppercase tracking-[0.2em] text-xs font-medium">{t.notFound.eyebrow}</p>
        <h1 className="mt-4 font-display font-bold text-white text-5xl md:text-7xl">
          {t.notFound.title}
        </h1>
        <p className="mt-6 text-muted max-w-md mx-auto">{t.notFound.body}</p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <CTAButton href="/">{t.notFound.back}</CTAButton>
          <Link href="/customer-area/contact-us" className="text-white hover:text-accent">
            {t.notFound.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}
