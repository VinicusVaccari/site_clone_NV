"use client";

import { useT } from "@/lib/i18n";

export default function NumbersSection() {
  const t = useT();
  return (
    <section className="relative text-white overflow-hidden py-24 md:py-28">
      {/* Atmospheric background */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 numbers-grid-bg opacity-30" />
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] emerald-glow" />
        <div className="absolute -bottom-24 -right-24 w-[420px] h-[420px] emerald-glow opacity-70" />
      </div>

      <div className="relative z-10 container-x">
        <div className="text-center mb-14 md:mb-16">
          <h2 className="font-display font-bold text-[32px] leading-[1.15] md:text-[48px] md:leading-[1.1] uppercase tracking-tight">
            {t.numbersSection.titlePre}{" "}
            <span className="text-mint">{t.numbersSection.titleHighlight}</span>
          </h2>
          <p className="text-[#CFD8D4] text-base md:text-lg mt-5">
            {t.numbersSection.subtitle}
          </p>
          <div className="w-24 h-[2px] bg-mint/60 mx-auto mt-7 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {t.numbers.map((n, i) => (
            <div
              key={i}
              className="flip-card h-[300px]"
              tabIndex={0}
              aria-label={`${n.value} ${n.unit} — ${n.caption}`}
            >
              <div className="flip-card-inner">
                <div className="flip-card-face flip-card-face--front">
                  <span className="stat-number font-display font-extrabold text-5xl md:text-6xl leading-none mb-2">
                    {n.value}
                  </span>
                  <p className="text-lg md:text-xl font-display font-semibold text-white uppercase tracking-[0.18em]">
                    {n.unit}
                  </p>
                  <p className="text-mint/60 text-[11px] uppercase tracking-[0.22em] mt-5">
                    {n.caption}
                  </p>
                </div>
                <div className="flip-card-face flip-card-face--back">
                  <h4 className="font-display font-bold text-mint text-lg md:text-xl mb-4">
                    {n.backTitle}
                  </h4>
                  <p className="text-[#CFD8D4] text-sm leading-relaxed">
                    {n.backBody}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
