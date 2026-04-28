"use client";

import Image from "next/image";
import { PlayCircle } from "lucide-react";
import CTAButton from "./CTAButton";
import { aboutImage } from "@/lib/data";
import { useT } from "@/lib/i18n";

export default function InstitutionalSection() {
  const t = useT();
  const s = t.institutional;
  return (
    <section className="relative pt-20 md:pt-32 pb-12 md:pb-16 bg-section-dark-inverse overflow-hidden">

      <div className="container-x relative">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div>
            <span className="inline-block text-mint uppercase tracking-[0.2em] text-xs font-medium mb-5">
              {s.eyebrow}
            </span>
            <h2 className="font-display font-bold text-mint text-[28px] leading-[36px] md:text-[44px] md:leading-[52px]">
              {s.title}
            </h2>
            <p className="mt-6 text-muted text-base md:text-lg leading-relaxed">
              {s.body1Before}
              <strong className="text-white">{s.body1Bold}</strong>
              {s.body1Middle}
              <strong className="text-white">{s.body1Bold2}</strong>
              {s.body1After}
            </p>
            <p className="mt-4 text-muted text-base md:text-lg leading-relaxed">
              {s.body2Before}
              <strong className="text-white">{s.body2Bold}</strong>
              {s.body2After}
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {s.stats.map((st) => (
                <Stat key={st.small} big={st.big} small={st.small} />
              ))}
            </div>

            <div className="mt-10">
              <CTAButton href="/on" variant="outline">
                {s.learnMore}
              </CTAButton>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[5/4] w-full overflow-hidden shadow-glow-green-strong">
              <Image
                src={aboutImage}
                alt={s.imgAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-deep/70 via-deep/20 to-transparent" />
              <button
                aria-label={s.playLabel}
                className="absolute inset-0 flex items-center justify-center group"
              >
                <span className="absolute w-24 h-24 rounded-full bg-accent/20 blur-2xl group-hover:bg-accent/40 transition-colors" />
                <PlayCircle
                  className="relative w-20 h-20 text-white group-hover:text-accent transition-colors drop-shadow-2xl"
                  strokeWidth={1}
                />
              </button>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:block bg-primary border border-mint/30 p-5 shadow-glow-green max-w-[220px]">
              <p className="text-mint text-xs uppercase tracking-[0.18em] mb-1">{s.sinceLabel}</p>
              <p className="font-display font-bold text-white text-3xl">1984</p>
              <p className="text-muted text-xs mt-1">{s.sinceNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ big, small }: { big: string; small: string }) {
  return (
    <div>
      <p className="font-display font-extrabold text-accent text-2xl md:text-3xl">{big}</p>
      <p className="text-muted text-xs md:text-sm mt-1 leading-snug">{small}</p>
    </div>
  );
}
