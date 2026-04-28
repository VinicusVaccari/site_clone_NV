"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, EffectFade } from "swiper/modules";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import "swiper/css";
import "swiper/css/effect-fade";
import { heroImages } from "@/lib/data";
import { useT } from "@/lib/i18n";
import CTAButton from "./CTAButton";

const AUTOPLAY_MS = 6000;

export default function HeroSlider() {
  const t = useT();
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = (i: number) => swiperRef.current?.slideToLoop(i);

  return (
    <section className="relative w-full h-[700px] md:h-[819px] overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        autoplay={{ delay: AUTOPLAY_MS, disableOnInteraction: false }}
        onSwiper={(s) => {
          swiperRef.current = s;
          setActiveIndex(s.realIndex);
        }}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
        className="w-full h-full"
      >
        {t.hero.map((s) => (
          <SwiperSlide key={s.id}>
            <div className="relative w-full h-full">
              <Image
                src={heroImages[s.id]}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 hero-overlay pointer-events-none" />

              <div className="relative z-10 h-full flex items-center">
                <div className="container-x">
                  <div className="max-w-3xl text-center md:text-left mx-auto md:mx-0">
                    {s.eyebrow && (
                      <span className="inline-block text-mint uppercase tracking-[0.2em] text-xs md:text-sm font-medium mb-5">
                        {s.eyebrow}
                      </span>
                    )}
                    <h1 className="font-display font-bold text-white text-[36px] leading-[42px] md:text-[56px] md:leading-[66px]">
                      {s.title}
                    </h1>
                    <p className="mt-6 text-white/90 text-base md:text-xl md:leading-[30px] max-w-2xl mx-auto md:mx-0">
                      {s.subtitle}
                    </p>
                    <div className="mt-10 flex justify-center md:justify-start">
                      <CTAButton href={s.ctaHref}>{s.ctaLabel}</CTAButton>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Right-side vertical pagination */}
      <div className="hidden md:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 flex-col gap-8">
        {t.hero.map((s, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={isActive}
              className="group flex items-center gap-4 text-left"
            >
              <span className="relative block w-px h-14 bg-white/20 overflow-hidden">
                {isActive && (
                  <span
                    key={`bar-${activeIndex}`}
                    className="absolute inset-x-0 top-0 h-full bg-accent hero-progress"
                  />
                )}
              </span>
              <span
                className={clsx(
                  "font-display font-bold text-sm tabular-nums transition-colors",
                  isActive ? "text-white" : "text-white/50 group-hover:text-white/90"
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={clsx(
                  "hidden lg:inline text-[11px] uppercase tracking-[0.22em] transition-colors whitespace-nowrap",
                  isActive ? "text-mint" : "text-white/40 group-hover:text-white/80"
                )}
              >
                {s.eyebrow}
              </span>
            </button>
          );
        })}
      </div>

      {/* Centered scroll-down indicator */}
      <button
        type="button"
        aria-label="Scroll down"
        onClick={() =>
          window.scrollTo({ top: window.innerHeight * 0.92, behavior: "smooth" })
        }
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 text-white/80 hover:text-accent transition-colors"
      >
        <span className="relative block w-[28px] h-[46px] rounded-full border-[1.5px] border-white/60 group-hover:border-accent transition-colors">
          <span className="scroll-dot absolute top-2 left-1/2 -translate-x-1/2 w-[3px] h-[7px] rounded-full bg-white" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.32em] text-white/70">
          scroll
        </span>
        <ChevronDown className="scroll-chevron w-4 h-4 -mt-1" strokeWidth={2} />
      </button>
    </section>
  );
}
