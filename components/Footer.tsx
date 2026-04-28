"use client";

import Link from "next/link";
import { Linkedin, Facebook, Instagram, Youtube } from "lucide-react";
import NewsletterCard from "./NewsletterCard";
import { useT } from "@/lib/i18n";

export default function Footer() {
  const t = useT();
  return (
    <footer className="bg-deep border-t border-white/5 pt-16 pb-8">
      <div className="container-x">
        <div className="grid lg:grid-cols-[1.1fr_1fr_1fr_1fr_1fr] gap-10">
          <NewsletterCard />

          <FooterCol title={t.footerCols.on} items={t.nav.on} />
          <FooterCol title={t.footerCols.businessUnits} items={t.nav.businessUnits} />
          <FooterCol title={t.footerCols.contents} items={t.nav.contents} />
          <FooterCol title={t.footerCols.customer} items={t.nav.customer} />
        </div>

        <div className="mt-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t border-white/10 pt-8">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-accent blur-md opacity-50" />
              <span className="relative font-display font-extrabold text-white text-lg">
                S
              </span>
            </div>
            <span className="font-display font-extrabold tracking-tight text-white text-2xl">
              selbetti
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Social href="https://linkedin.com" icon={<Linkedin className="w-4 h-4" />} label="LinkedIn" />
            <Social href="https://facebook.com" icon={<Facebook className="w-4 h-4" />} label="Facebook" />
            <Social href="https://instagram.com" icon={<Instagram className="w-4 h-4" />} label="Instagram" />
            <Social href="https://youtube.com" icon={<Youtube className="w-4 h-4" />} label="YouTube" />
          </div>
        </div>

        <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-muted">
          <p>{t.footer.rights}</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-accent">{t.footer.privacy}</Link>
            <Link href="/ethics-channel" className="hover:text-accent">{t.footer.ethics}</Link>
            <Link href="/social-responsibility" className="hover:text-accent">{t.footer.social}</Link>
            <span>{t.footer.producedBy}</span>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h3 className="font-display font-bold text-white text-sm uppercase tracking-[0.14em] mb-5">
        {title}
      </h3>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              className="text-muted hover:text-white text-sm transition-colors"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Social({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-accent hover:border-accent transition-colors"
    >
      {icon}
    </a>
  );
}
