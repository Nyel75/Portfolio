import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown,
  Briefcase,
  Compass,
  Expand,
  FileText,
  Mail,
} from "lucide-react";
import { LightboxImage, PROFILE } from "../data/portfolioData";
import {
  BambooForeground,
  HankoSeal,
  MountainSilhouetteFar,
  PaperLantern,
  ScrollCorners,
} from "./OrientalMotifs";

interface HeroParallaxProps {
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
  onOpenResume: () => void;
}

export const HeroParallax: React.FC<HeroParallaxProps> = ({
  onOpenLightbox,
  onOpenResume,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  // Multi-layer parallax depth curves
  const bgArtY = useTransform(smoothScroll, [0, 1], ["0%", "22%"]);
  const bgArtScale = useTransform(smoothScroll, [0, 1], [1.03, 1.15]);
  const mistDriftY = useTransform(smoothScroll, [0, 1], ["0%", "30%"]);
  const lowRidgeY = useTransform(smoothScroll, [0, 1], ["0%", "14%"]);
  const lanternsY = useTransform(smoothScroll, [0, 1], ["0%", "-12%"]);
  const foregroundBambooY = useTransform(smoothScroll, [0, 1], ["0%", "-16%"]);
  const contentY = useTransform(smoothScroll, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(smoothScroll, [0, 0.88], [1, 0.16]);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 10,
      rotateY: px * 10,
    });
  };

  const resetPortraitTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-[100vh] flex items-center overflow-hidden pt-[84px] pb-24"
    >
      {/* LAYER 0: Generated Samurai & Ancient China Twilight Painting */}
      <motion.div
        style={{ y: bgArtY, scale: bgArtScale }}
        className="absolute inset-0 -z-40 will-change-transform"
      >
        <img
          src="theme/hero-samurai-china.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-80"
        />
        {/* Sculpted ink vignette: deep dark on left for crisp text, open on right so Samurai & Pagoda glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A0C]/95 via-[#0B0A0C]/62 to-[#0B0A0C]/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0A0C]/75 via-transparent to-[#0B0A0C]" />
      </motion.div>

      {/* LAYER 1: Drifting Atmospheric Valley Mist & Lantern Glow */}
      <motion.div
        style={{ y: mistDriftY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[10%] h-[34vh] -z-30 will-change-transform animate-mist"
      >
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_68%_45%,rgba(228,71,62,0.16),transparent_58%),radial-gradient(ellipse_at_35%_75%,rgba(212,175,55,0.09),transparent_60%)] blur-xl" />
      </motion.div>

      {/* LAYER 2: Low Horizon Mountain Silhouette (blends bottom edge without covering the Samurai) */}
      <motion.div
        style={{ y: lowRidgeY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[19vh] -z-20 will-change-transform"
      >
        <MountainSilhouetteFar className="w-full h-full opacity-75" />
      </motion.div>

      {/* LAYER 3: Hanging Swaying Ancient Chinese Paper Lanterns (counter-parallax) */}
      <motion.div
        style={{ y: lanternsY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 will-change-transform"
      >
        <PaperLantern className="hidden md:block absolute top-[72px] right-[3.5%] w-10 h-20 opacity-90" />
        <PaperLantern
          slow
          className="hidden lg:block absolute top-[68px] right-[9.5%] w-8 h-16 opacity-70"
        />
      </motion.div>

      {/* LAYER 4: Counter-Parallax Foreground Bamboo Fronds */}
      <motion.div
        style={{ y: foregroundBambooY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-10 h-[44vh] z-10 will-change-transform"
      >
        <BambooForeground className="w-full h-full opacity-65" />
      </motion.div>

      {/* LAYER 5: Hero Content + Framed Retained Portrait */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-30 max-w-7xl mx-auto w-full px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
      >
        {/* Left Column: Calligraphy Title & Story */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-[3px] border border-[#D4AF37]/30 bg-[#151116]/80 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#E4473E] animate-pulse" />
            <span className="font-mono-code text-[11px] tracking-[0.16em] uppercase text-[#E9CF7C]">
              {PROFILE.rolePrimary} · {PROFILE.currentCompany}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative"
          >
            <h1 className="font-display text-4xl sm:text-6xl xl:text-[4.35rem] font-bold leading-[1.03] tracking-wide text-[#F5EDE0]">
              <span className="block">{PROFILE.firstName}</span>
              <span className="block text-gold-gradient italic font-editorial font-semibold text-5xl sm:text-7xl xl:text-[5rem] mt-1">
                {PROFILE.lastName}
              </span>
            </h1>

            {/* Subtle East-Asian brush tagline */}
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono-code tracking-[0.16em] text-[#B8AA97]">
              <span className="font-hanzi text-sm text-[#C8322B]">
                武士道 · 品質守護
              </span>
              <span className="h-[1px] w-10 bg-[#D4AF37]/45" />
              <span className="uppercase">
                Playwright · k6 · Burp Suite · React
              </span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="text-base sm:text-lg text-[#CFC3B2] leading-relaxed max-w-xl"
          >
            {PROFILE.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <a
              href="#experience"
              className="group inline-flex items-center gap-2.5 px-5 py-3.5 rounded-[3px] bg-gradient-to-r from-[#C8322B] to-[#A6211B] text-[#F5EDE0] font-mono-code text-xs uppercase tracking-[0.14em] border border-[#E4473E]/60 shadow-[0_10px_30px_rgba(200,50,43,0.4)] hover:shadow-[0_14px_38px_rgba(200,50,43,0.6)] hover:-translate-y-0.5 transition-all"
            >
              <Briefcase className="w-4 h-4" />
              <span>Experience</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-[3px] bg-[#151116]/85 backdrop-blur-md text-[#E9CF7C] font-mono-code text-xs uppercase tracking-[0.14em] border border-[#D4AF37]/50 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#E4473E]" />
              <span>View / Save CV</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[3px] bg-[#151116]/75 backdrop-blur-md text-[#F5EDE0] font-mono-code text-xs uppercase tracking-[0.14em] border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:text-[#E9CF7C] hover:-translate-y-0.5 transition-all"
            >
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>Contact</span>
            </a>
          </motion.div>

          {/* Quick Samurai Honour Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.42 }}
            className="pt-6 grid grid-cols-3 gap-4 max-w-xl border-t border-[#D4AF37]/20"
          >
            <div>
              <p className="font-display text-lg sm:text-2xl font-bold text-[#E9CF7C]">
                S.P. Madrid
              </p>
              <p className="font-mono-code text-[10px] sm:text-[11px] uppercase tracking-wider text-[#B8AA97]">
                QA Engineer (2026–Present)
              </p>
            </div>
            <div>
              <p className="font-display text-lg sm:text-2xl font-bold text-[#E9CF7C]">
                Top 15
              </p>
              <p className="font-mono-code text-[10px] sm:text-[11px] uppercase tracking-wider text-[#B8AA97]">
                Global WCHL (11.7k)
              </p>
            </div>
            <div>
              <p className="font-display text-lg sm:text-2xl font-bold text-[#E9CF7C]">
                91.61
              </p>
              <p className="font-mono-code text-[10px] sm:text-[11px] uppercase tracking-wider text-[#B8AA97]">
                BSCS Grade (VMUF)
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Parallax Framed Portrait (Retained image/profile.jpg) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div
            onMouseMove={handlePortraitMove}
            onMouseLeave={resetPortraitTilt}
            style={{ perspective: 1000 }}
            className="relative"
          >
            {/* Vertical Japanese/Chinese calligraphic scroll strip alongside frame */}
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center gap-2 absolute -left-11 top-6 py-3 px-2 rounded-[2px] border border-[#D4AF37]/25 bg-[#121014]/85 text-[#D4AF37]/80 font-hanzi text-sm tracking-widest select-none"
              style={{ writingMode: "vertical-rl" }}
            >
              品質の守護者・開発者
            </div>

            <motion.div
              animate={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="relative w-[270px] sm:w-[330px] p-3.5 scroll-panel rounded-[4px] group cursor-zoom-in"
              onClick={() => onOpenLightbox([PROFILE.portrait], 0)}
            >
              <ScrollCorners />

              {/* Crimson glow behind portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rounded-full bg-[radial-gradient(circle,rgba(200,50,43,0.22),transparent_68%)] blur-xl opacity-80 group-hover:opacity-100 transition-opacity"
              />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] border border-[#D4AF37]/30 bg-[#121014]">
                <img
                  src={PROFILE.portrait.src}
                  alt={PROFILE.portrait.alt}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                {/* Subtle bottom gradient for plaque legibility */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0A0C]/85 via-[#0B0A0C]/30 to-transparent" />

                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-[2px] bg-[#0B0A0C]/75 border border-[#D4AF37]/35 text-[10px] font-mono-code uppercase tracking-wider text-[#E9CF7C] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3 h-3" /> Inspect
                </span>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="font-mono-code text-[10px] tracking-[0.14em] text-[#E9CF7C] uppercase flex items-center gap-1.5">
                    <Compass className="w-3 h-3 text-[#C8322B]" />
                    {PROFILE.portrait.tag}
                  </span>
                  <HankoSeal char={PROFILE.sealChar} size="sm" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-[#B8AA97]">
        <span className="font-mono-code text-[10px] uppercase tracking-[0.26em]">
          Scroll The Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-[#D4AF37]" />
        </motion.div>
      </div>

      {/* Seamless blend into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0A0C] to-transparent z-20"
      />
    </section>
  );
};
