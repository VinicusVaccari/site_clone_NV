"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Clock, ArrowLeft, ArrowRight } from "lucide-react";
import "swiper/css";
import { blogPostsMeta } from "@/lib/data";
import { useT } from "@/lib/i18n";
import SectionTitle from "./SectionTitle";

export default function BlogCarousel() {
  const t = useT();
  const swiperRef = useRef<SwiperType | null>(null);

  const postsBySlug = Object.fromEntries(blogPostsMeta.map((m) => [m.slug, m]));

  return (
    <section className="py-20 md:py-28 bg-deep">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle
            eyebrow={t.blogSection.eyebrow}
            title={t.blogSection.title}
            align="left"
            className="!mx-0"
          />
          <div className="flex items-center gap-3">
            <button
              aria-label={t.blogSection.prev}
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-accent hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              aria-label={t.blogSection.next}
              onClick={() => swiperRef.current?.slideNext()}
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-accent hover:text-accent transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <Swiper
          onSwiper={(s) => (swiperRef.current = s)}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {t.blogPosts.map((p) => {
            const meta = postsBySlug[p.slug];
            return (
              <SwiperSlide key={p.slug} className="h-auto">
                <article className="bg-primary border border-white/5 h-full flex flex-col overflow-hidden hover:border-mint/40 transition-colors">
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
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="inline-block self-start bg-mint/15 text-mint text-xs uppercase tracking-[0.14em] px-3 py-1 rounded-full mb-4">
                      {p.category}
                    </span>
                    <h3 className="font-display font-bold text-white text-lg leading-snug mb-3">
                      <Link href={`/contents/blog/${p.slug}`} className="hover:text-accent">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="text-muted text-sm flex-1 leading-relaxed">{p.excerpt}</p>
                    {meta && (
                      <div className="mt-5 flex items-center gap-2 text-muted text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{meta.readingMin} {t.blogSection.readMin}</span>
                      </div>
                    )}
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}
