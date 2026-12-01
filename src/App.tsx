import React, { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { LightboxImage, NAV_CHAPTERS } from "./data/portfolioData";
import { InkParticleCanvas } from "./components/InkParticleCanvas";
import { ParallaxScrollProgress } from "./components/ParallaxScrollProgress";
import { Navbar } from "./components/Navbar";
import { HeroParallax } from "./components/HeroParallax";
import { AboutSection } from "./components/AboutSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { SkillsSection } from "./components/SkillsSection";
import { ParallaxBanner } from "./components/ParallaxBanner";
import { ThesisSection } from "./components/ThesisSection";
import { AchievementsSection } from "./components/AchievementsSection";
import { CertificationsSection } from "./components/CertificationsSection";
import { ContactSection } from "./components/ContactSection";
import { Lightbox } from "./components/Lightbox";
import { ResumeModal } from "./components/ResumeModal";
import { HankoSeal, PagodaCliffSilhouette } from "./components/OrientalMotifs";

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("top");
  const [particlesEnabled, setParticlesEnabled] = useState<boolean>(true);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [lightboxState, setLightboxState] = useState<{
    images: LightboxImage[];
    index: number | null;
  }>({
    images: [],
    index: null,
  });

  // Track currently visible chapter for navbar & right-edge scroll rail
  useEffect(() => {
    const ids = NAV_CHAPTERS.map((c) => c.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0, 0.15, 0.35],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openLightbox = useCallback((images: LightboxImage[], index: number) => {
    setLightboxState({ images, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  }, []);

  const navigateLightbox = useCallback((nextIndex: number) => {
    setLightboxState((prev) => ({ ...prev, index: nextIndex }));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0A0C] text-[#F5EDE0] bg-lattice">
        {/* Subtle Xuan-Paper Ink Grain */}
        <div className="ink-grain" aria-hidden="true" />

        {/* Interactive HTML5 Canvas Drifting Plum Petals & Lantern Embers */}
        <InkParticleCanvas enabled={particlesEnabled} />

        {/* Scroll Progress Silk Ribbon & Right-Side Hanzi Chapter Rail */}
        <ParallaxScrollProgress activeSection={activeSection} />

        {/* Sticky Lacquer Navbar */}
        <Navbar
          activeSection={activeSection}
          particlesEnabled={particlesEnabled}
          onToggleParticles={() => setParticlesEnabled((p) => !p)}
          onOpenResume={() => setResumeOpen(true)}
        />

        {/* Main Scroll Narrative */}
        <main className="relative z-10">
          <HeroParallax
            onOpenLightbox={openLightbox}
            onOpenResume={() => setResumeOpen(true)}
          />

          <AboutSection />

          <ExperienceSection />

          <SkillsSection />

          {/* Shan-Shui Ancient China Parallax Interlude 1 */}
          <ParallaxBanner
            imageSrc="theme/shan-shui-parallax.jpg"
            hanziQuote="千里之行，始於足下"
            englishQuote="A journey of a thousand miles begins with a single deliberate line of code."
            attribution="Inspired by Laozi · Tao Te Ching"
            sealChar="道"
          />

          <ThesisSection onOpenLightbox={openLightbox} />

          <AchievementsSection onOpenLightbox={openLightbox} />

          {/* Samurai & Pagoda Twilight Parallax Interlude 2 */}
          <ParallaxBanner
            imageSrc="theme/hero-samurai-china.jpg"
            hanziQuote="七転び八起き"
            englishQuote="Fall seven times, stand up eight — refine the craft until it endures."
            attribution="Samurai Proverb · Bushido Spirit"
            sealChar="武"
            objectPosition="center 40%"
          />

          <CertificationsSection onOpenLightbox={openLightbox} />

          <ContactSection onOpenResume={() => setResumeOpen(true)} />

          {/* Closing Ancient Pagoda & Samurai Torii Horizon Silhouette */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative w-full h-36 sm:h-48 -mb-1 overflow-hidden"
          >
            <PagodaCliffSilhouette className="w-full h-full opacity-95" />
          </div>
        </main>

        {/* Imperial Lacquer Footer */}
        <footer className="relative z-10 border-t border-[#D4AF37]/20 bg-[#09080A]/95">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-[#8A7C6B]">
            <div className="flex items-center gap-3">
              <HankoSeal char="仁" size="sm" />
              <span className="text-[#CFC3B2]">
                © 2026 Renniel Khervy Lomibao
              </span>
            </div>
            <span className="text-center sm:text-right">
              Built with React, TypeScript, Framer Motion, Tailwind CSS &amp;
              HTML5 Canvas
            </span>
          </div>
        </footer>

        {/* Shared Multi-Image Lightbox */}
        <Lightbox
          images={lightboxState.images}
          currentIndex={lightboxState.index}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
        />

        {/* LinkedIn-Synced Printable Resume / CV Modal */}
        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
