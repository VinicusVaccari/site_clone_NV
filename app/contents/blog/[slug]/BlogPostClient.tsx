"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { blogPostsMeta } from "@/lib/data";
import { useT } from "@/lib/i18n";

export default function BlogPostClient({ slug }: { slug: string }) {
  const t = useT();
  const post = t.blogPosts.find((p) => p.slug === slug);
  const meta = blogPostsMeta.find((m) => m.slug === slug);
  if (!post || !meta) notFound();

  return (
    <article className="pt-36 md:pt-44 pb-28 bg-deep min-h-screen">
      <div className="container-x max-w-3xl">
        <Link href="/contents/blog" className="text-mint text-sm hover:text-accent">
          {t.blogDetail.back}
        </Link>
        <span className="block mt-6 text-mint uppercase tracking-[0.2em] text-xs font-medium">
          {post.category}
        </span>
        <h1 className="mt-3 font-display font-bold text-white text-[32px] leading-[40px] md:text-[48px] md:leading-[58px]">
          {post.title}
        </h1>
        <div className="mt-4 flex items-center gap-2 text-muted text-xs">
          <Clock className="w-3.5 h-3.5" />
          <span>{meta.readingMin} {t.blogSection.readMin}</span>
        </div>
        <div className="relative aspect-[16/9] w-full mt-10">
          <Image src={meta.image} alt={post.title} fill sizes="800px" className="object-cover" />
        </div>
        <div className="prose prose-invert mt-10 text-muted leading-relaxed space-y-5">
          <p className="text-lg text-white/90">{post.excerpt}</p>
          <p>{t.blogDetail.placeholder}</p>
        </div>
      </div>
    </article>
  );
}
