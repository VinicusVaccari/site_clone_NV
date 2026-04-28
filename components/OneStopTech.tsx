"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { oneStopBenefitImages } from "@/lib/data";
import { useT } from "@/lib/i18n";

export default function OneStopTech() {
  const t = useT();
  const [active, setActive] = useState(0);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const getItems = () =>
      itemsRef.current.filter(
        (el): el is HTMLDivElement => el !== null
      );

    let rafId = 0;
    const update = () => {
      const items = getItems();
      if (items.length === 0) return;
      const viewportMid = window.innerHeight / 2;
      let closestIdx = 0;
      let closestDist = Infinity;
      items.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const dist = Math.abs(mid - viewportMid);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
      });
      setActive(closestIdx);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [t.oneStop.benefits.length]);

  const benefits = t.oneStop.benefits;
  const lastIdx = benefits.length - 1;

  const focusItem = (i: number) => {
    itemsRef.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="relative text-white py-24 md:py-28">
      {/* Atmospheric bg isolated in its own overflow-hidden wrapper so
          it doesn't break position: sticky on the image column. */}
      <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -right-24 w-[420px] h-[420px] emerald-glow" />
      </div>

      <div className="relative z-10 container-x">
        <div className="mb-14 md:mb-16 max-w-3xl">
          <span className="inline-block text-mint uppercase tracking-[0.22em] text-xs md:text-sm font-medium mb-4">
            {t.oneStop.eyebrow}
          </span>
          <h2 className="font-display font-bold text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1]">
            {t.oneStop.titlePre}{" "}
            <span className="text-mint">{t.oneStop.titleHighlight}</span>
          </h2>
          <p className="text-[#CFD8D4] text-base md:text-lg mt-5 max-w-2xl">
            {t.oneStop.subtitle}
          </p>
        </div>

        {/* Grid 2-col: each cell stretches to the row height by default,
            which is the cards column's height. Putting sticky on an
            INNER div inside the (stretched) grid cell is the reliable
            pattern — the outer cell gives it the vertical runway. */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* LEFT: image panel */}
          <div className="relative">
            <div className="lg:sticky lg:top-28">
              <div className="relative">
                <div className="absolute -inset-6 bg-emerald/15 rounded-[3rem] blur-3xl opacity-60" />
                <div className="relative w-full h-[380px] lg:h-[540px] rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 shadow-2xl p-2">
                  <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent z-20 pointer-events-none" />
                    <div className="absolute inset-x-0 top-0 h-1 bg-mint/40 shadow-[0_0_15px_#80baa5] z-20 pointer-events-none animate-scan" />
                    {benefits.map((b, i) => (
                      <Image
                        key={i}
                        src={oneStopBenefitImages[i] ?? oneStopBenefitImages[0]}
                        alt={b.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority={i === 0}
                        className={clsx(
                          "img-layer object-cover",
                          i === active && "img-layer--active"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: scrollable cards */}
          <div className="flex flex-col space-y-[14vh] pb-[24vh] pt-4">
            {benefits.map((b, i) => {
              const isActive = i === active;
              const isAccent = i === lastIdx;
              return (
                <div
                  key={i}
                  ref={(el) => {
                    itemsRef.current[i] = el;
                  }}
                  data-idx={i}
                  onClick={() => focusItem(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      focusItem(i);
                    }
                  }}
                  className={clsx(
                    "scroll-item p-6 md:p-8 cursor-pointer",
                    isActive && "scroll-item--active",
                    isActive && isAccent && "scroll-item--accent"
                  )}
                >
                  <h3
                    className={clsx(
                      "font-display font-bold text-xl md:text-2xl mb-3 flex items-center gap-3 transition-colors",
                      isActive
                        ? isAccent
                          ? "text-accent"
                          : "text-mint"
                        : "text-white"
                    )}
                  >
                    <span
                      className={clsx(
                        "w-2 h-2 rounded-full transition-opacity duration-300 shrink-0",
                        isActive ? "opacity-100" : "opacity-0",
                        isAccent
                          ? "bg-accent shadow-[0_0_10px_#EF8943]"
                          : "bg-mint shadow-[0_0_10px_#80baa5]"
                      )}
                    />
                    {b.title}
                  </h3>
                  <p className="text-[#CFD8D4] text-base md:text-lg leading-relaxed">
                    {b.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Thin tech divider at the bottom */}
      <div className="relative z-10 container-x mt-10">
        <div className="tech-line" />
      </div>
    </section>
  );
}
