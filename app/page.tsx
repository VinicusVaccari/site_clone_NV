import HeroSlider from "@/components/HeroSlider";
import InstitutionalSection from "@/components/InstitutionalSection";
import SolutionsGrid from "@/components/SolutionsGrid";
import ClientsStrip from "@/components/ClientsStrip";
import NumbersSection from "@/components/NumbersSection";
import OneStopTech from "@/components/OneStopTech";
import CasesCarousel from "@/components/CasesCarousel";
import PartnersGrid from "@/components/PartnersGrid";
import BlogCarousel from "@/components/BlogCarousel";
import FAQ from "@/components/FAQ";
import LazySection from "@/components/LazySection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <InstitutionalSection />

      <LazySection minHeight={900}>
        <SolutionsGrid />
      </LazySection>

      <LazySection minHeight={260}>
        <ClientsStrip />
      </LazySection>

      {/* Wrapper holding Numbers + OneStopTech so the monumental "S"
          letter-ambiente bleeds across both blocks. */}
      <div className="relative bg-deep">
        <div aria-hidden className="ambient-letter-container">
          <span className="ambient-letter font-display" style={{ fontWeight: 900 }}>
            S
          </span>
        </div>

        <LazySection minHeight={380}>
          <NumbersSection />
        </LazySection>

        <LazySection minHeight={900}>
          <OneStopTech />
        </LazySection>
      </div>

      <LazySection minHeight={600}>
        <CasesCarousel />
      </LazySection>

      <LazySection minHeight={700}>
        <PartnersGrid />
      </LazySection>

      <LazySection minHeight={700}>
        <BlogCarousel />
      </LazySection>

      <LazySection minHeight={600}>
        <FAQ />
      </LazySection>
    </>
  );
}
