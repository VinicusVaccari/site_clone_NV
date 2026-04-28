"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { blogPostsMeta } from "@/lib/data";
import { useT } from "@/lib/i18n";
import SectionTitle from "@/components/SectionTitle";

export default function BlogPage() {
  const t = useT();
  const metaBySlug = Object.fromEntries(blogPostsMeta.map((m) => [m.slug, m]));
  return (
    <section className="pt-36 md:pt-44 pb-28 bg-deep min-h-screen">
      <div className="container-x">
        <SectionTitle eyebrow={t.blogPage.eyebrow} title={t.blogPage.title} />
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.blogPosts.map((p) => {
            const meta = metaBySlug[p.slug];
            return (
              <article
                key={p.slug}
                className="bg-primary border border-white/5 overflow-hidden hover:border-mint/40 transition-colors"
              >
                <div className="relative aspect-[16/9] w-full">
                  {meta && (
                    <Image
                      src={meta.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="p-6">
                  <span className="inline-block bg-mint/15 text-mint text-xs uppercase tracking-[0.14em] px-3 py-1 rounded-full mb-4">
                    {p.category}
                  </span>
                  <h3 className="font-display font-bold text-white text-lg leading-snug mb-3">
                    <Link href={`/contents/blog/${p.slug}`} className="hover:text-accent">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{p.excerpt}</p>
                  {meta && (
                    <div className="mt-5 flex items-center gap-2 text-muted text-xs">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{meta.readingMin} {t.blogSection.readMin}</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
