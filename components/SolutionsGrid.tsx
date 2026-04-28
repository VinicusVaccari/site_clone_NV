"use client";

import { solutionIcons } from "@/lib/data";
import { useT } from "@/lib/i18n";

type Star = {
  top: string;
  left: string;
  size: number;
  kind: "emerald" | "white";
};

// Hand-placed so they read as a constellation, not a random spray.
const STARS: Star[] = [
  { top: "10%", left: "14%", size: 3, kind: "emerald" },
  { top: "16%", left: "62%", size: 2, kind: "white" },
  { top: "22%", left: "86%", size: 3, kind: "emerald" },
  { top: "8%", left: "44%", size: 2, kind: "white" },
  { top: "32%", left: "22%", size: 2, kind: "white" },
  { top: "30%", left: "78%", size: 2, kind: "emerald" },
  { top: "44%", left: "8%", size: 3, kind: "emerald" },
  { top: "42%", left: "92%", size: 2, kind: "white" },
  { top: "54%", left: "36%", size: 2, kind: "white" },
  { top: "58%", left: "70%", size: 3, kind: "emerald" },
  { top: "20%", left: "32%", size: 1.5, kind: "white" },
  { top: "48%", left: "56%", size: 1.5, kind: "white" },
];

export default function SolutionsGrid() {
  const t = useT();
  return (
    <section className="relative bg-section-dark text-white text-center overflow-hidden pt-16 md:pt-20 pb-28 md:pb-36 isolate">
      {/* Scene — stacked back-to-front. The whole decorative layer is
          masked so it fades IN from the top, letting the base colour
          continue seamlessly from the section above. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 5%, #000 15%, #000 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 5%, #000 15%, #000 100%)",
        }}
      >
        {/* Orbital arcs (far background) */}
        <div className="orbit-arc orbit-arc--outer" />
        <div className="orbit-arc orbit-arc--inner" />
        {/* Planet limb rising from below */}
        <div className="absolute inset-0 universe-limb" />
        {/* Rembrandt key light */}
        <div className="absolute inset-0 universe-key" />
        {/* Fine constellation dust */}
        <div className="absolute inset-0 universe-dots" />
        {/* Hand-placed brighter stars */}
        {STARS.map((s, i) => (
          <span
            key={i}
            className={s.kind === "emerald" ? "star-emerald" : "star-white"}
            style={{
              position: "absolute",
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
            }}
          />
        ))}
        {/* Horizon halo */}
        <div className="universe-horizon" />
        {/* ND-filter vignette (above scene, below content) */}
        <div className="absolute inset-0 universe-vignette" />
      </div>

      <div className="relative z-10 container-x">
        {/* Section glyph */}
        <div className="flex items-center justify-center gap-5 mb-8">
          <span className="section-glyph-square" aria-hidden />
          <span className="section-glyph-circle" aria-hidden />
        </div>

        <div className="max-w-3xl mx-auto">
          <span className="inline-block text-mint uppercase tracking-[0.24em] text-xs md:text-sm font-medium mb-5">
            {t.solutionsSection.eyebrow}
          </span>
          <h2 className="font-display font-semibold text-white text-[32px] leading-[1.2] md:text-[48px] md:leading-[1.21] drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]">
            {t.solutionsSection.title}
          </h2>
          <p className="mt-6 text-[#CFD8D4] text-base md:text-[17px] leading-relaxed max-w-[720px] mx-auto">
            {t.solutionsSection.subtitle}
          </p>
        </div>

        <div className="mt-20 solutions-grid">
          {t.solutions.map(({ slug, title, desc }) => {
            const Icon = solutionIcons[slug];
            return (
              <div
                key={slug}
                className="group flex flex-col items-center text-center gap-4 cursor-default"
              >
                <div className="solution-badge transition-all duration-500 ease-out shadow-[0_0_18px_rgba(29,191,126,0.18)] group-hover:-translate-y-1 group-hover:shadow-[0_0_32px_rgba(29,191,126,0.55)]">
                  {Icon && (
                    <Icon className="w-7 h-7 text-[#00774B]" strokeWidth={1.75} />
                  )}
                </div>
                <h3 className="font-display font-medium text-white text-lg md:text-xl leading-tight">
                  {title}
                </h3>
                <p className="text-[#B8C5BF] text-sm leading-[1.55] max-w-[240px]">
                  {desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
