"use client";

import Link from "next/link";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation } from "swiper/modules";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import "swiper/css";
import { useT } from "@/lib/i18n";
import SectionTitle from "./SectionTitle";

export default function CasesCarousel() {
  const t = useT();
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="py-20 md:py-28 bg-deep">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle
            eyebrow={t.casesSection.eyebrow}
            title={t.casesSection.title}
            align="left"
            className="!mx-0"
          />
          <div className="flex items-center gap-3">
            <button
              aria-label={t.casesSection.prev}
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-accent hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              aria-label={t.casesSection.next}
              onClick={() => swiperRef.current?.slideNext()}
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-accent hover:text-accent transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          onSwiper={(s) => (swiperRef.current = s)}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1.4 },
            1024: { slidesPerView: 2.2 },
            1280: { slidesPerView: 2.6 },
          }}
          className="!pb-2"
        >
          {t.cases.map((c) => (
            <SwiperSlide key={c.slug} className="h-auto">
              <article className="bg-primary border border-white/5 p-8 md:p-10 h-full flex flex-col min-h-[320px]">
                <span className="text-mint text-xs md:text-sm uppercase tracking-[0.18em] mb-4">
                  {c.category}
                </span>
                <h3 className="font-display font-bold text-white text-2xl md:text-[28px] leading-snug mb-5">
                  {c.title}
                </h3>
                <p className="text-muted flex-1 leading-relaxed">{c.description}</p>
                <Link
                  href={`/success-stories/${c.slug}`}
                  className="inline-flex items-center gap-2 text-accent hover:text-accent-hover mt-6 font-medium text-sm"
                >
                  {t.casesSection.cta}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-10 text-center">
          <Link
            href="/success-stories"
            className="text-white hover:text-accent underline underline-offset-4 decoration-accent/40 text-sm"
          >
            {t.casesSection.viewAll}
          </Link>
        </div>
      </div>
    </section>
  );
}
