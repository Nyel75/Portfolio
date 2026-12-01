import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "../data/portfolioData";
import { HankoSeal, ScrollCorners, SectionHeading } from "./OrientalMotifs";

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Floating background calligraphy watermark moving at distinct parallax rate
  const watermarkY = useTransform(scrollYProgress, [0, 1], ["-18%", "22%"]);
  const cardShiftY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Parallax Background Calligraphy Watermark */}
      <motion.div
        style={{ y: watermarkY }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-8 top-8 font-hanzi text-[14rem] sm:text-[20rem] leading-none text-[#D4AF37]/[0.035] font-bold"
      >
        道
      </motion.div>

      <SectionHeading
        index="01"
        hanzi="伝"
        title="About"
        subtitle="Bridging development speed and software quality — from front-end craft to E2E automation and load resilience."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Editorial Scroll Story + 4 Key Impact Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="relative scroll-panel rounded-[4px] p-7 sm:p-10">
            <ScrollCorners />

            <div className="flex items-center gap-3 mb-5">
              <span className="h-5 w-1 bg-[#C8322B]" />
              <span className="font-mono-code text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
                QA Engineer · Test Automation &amp; Performance Specialist
              </span>
            </div>

            <p className="font-editorial text-xl sm:text-[1.52rem] leading-relaxed text-[#F5EDE0]">
              {PROFILE.aboutLead}
            </p>

            {/* 4 Key Areas of Impact from LinkedIn */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PROFILE.impactAreas.map((area) => (
                <div
                  key={area.title}
                  className="p-4 rounded-[3px] bg-[#100D12]/90 border border-[#D4AF37]/18 hover:border-[#D4AF37]/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-xs sm:text-[13px] font-bold tracking-wide text-[#E9CF7C] uppercase">
                      {area.title}
                    </h3>
                    <span className="font-hanzi text-xs text-[#C8322B]">
                      {area.hanzi}
                    </span>
                  </div>
                  <p className="text-xs text-[#B8AA97] leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-[#D4AF37]/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <HankoSeal char="道" size="sm" />
                <div>
                  <p className="font-mono-code text-xs uppercase tracking-wider text-[#E9CF7C]">
                    Craft Over Noise
                  </p>
                  <p className="text-xs text-[#B8AA97]">
                    Tested for security, responsiveness, and production scale.
                  </p>
                </div>
              </div>
              <span className="font-hanzi text-sm tracking-[0.3em] text-[#8A7C6B]">
                一期一会
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Lacquered Dossier Details with subtle parallax lift */}
        <motion.div
          style={{ y: cardShiftY }}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="lg:col-span-5 scroll-panel rounded-[4px] p-6 sm:p-8 relative"
        >
          <ScrollCorners />

          <div className="flex items-center justify-between pb-4 mb-2 border-b border-[#D4AF37]/20">
            <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
              Personal Dossier
            </span>
            <span className="font-hanzi text-xs text-[#C8322B]">履歴書</span>
          </div>

          <div className="divide-y divide-[#D4AF37]/15">
            {PROFILE.details.map((row) => (
              <div
                key={row.label}
                className="py-4 flex items-start gap-4 group transition-colors"
              >
                <span className="w-8 h-8 rounded-[3px] shrink-0 bg-[#C8322B]/15 border border-[#C8322B]/35 text-[#E9CF7C] font-hanzi text-sm flex items-center justify-center group-hover:bg-[#C8322B] group-hover:text-[#F5EDE0] transition-colors">
                  {row.hanzi}
                </span>
                <div>
                  <span className="block font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#699B87]">
                    {row.label}
                  </span>
                  <span className="block text-[0.95rem] text-[#F5EDE0] mt-0.5 leading-snug">
                    {row.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
