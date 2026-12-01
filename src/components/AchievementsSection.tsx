import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Award, Expand, MapPin } from "lucide-react";
import { ACHIEVEMENTS, LightboxImage } from "../data/portfolioData";
import { HankoSeal, ScrollCorners, SectionHeading } from "./OrientalMotifs";

interface AchievementsSectionProps {
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  onOpenLightbox,
}) => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  return (
    <section
      id="achievements"
      className="relative py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <SectionHeading
        index="05"
        hanzi="武"
        title="Achievements & Contests"
        subtitle="Battles waged in hackathons, blockchain arenas, and inter-university coding tournaments."
      />

      <div ref={timelineRef} className="relative pl-6 sm:pl-12">
        {/* Background static spine */}
        <div
          aria-hidden="true"
          className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] bg-[#D4AF37]/15"
        />
        {/* Scroll-drawn crimson-gold ink blade spine */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: spineScaleY }}
          className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-[#C8322B] via-[#E4473E] to-[#D4AF37] shadow-[0_0_12px_rgba(228,71,62,0.55)]"
        />

        <div className="space-y-12">
          {ACHIEVEMENTS.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.65, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Timeline Seal Node */}
              <div
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[41px] top-6 w-5 h-5 rounded-full bg-[#0B0A0C] border-2 border-[#D4AF37] flex items-center justify-center shadow-[0_0_14px_rgba(200,50,43,0.6)]"
              >
                <span className="w-2 h-2 rounded-full bg-[#E4473E]" />
              </div>

              <div className="relative scroll-panel scroll-panel-hover rounded-[4px] p-6 sm:p-8">
                <ScrollCorners />

                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono-code text-xs tracking-[0.14em] text-[#699B87] uppercase">
                      {entry.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] bg-[#C8322B]/15 border border-[#C8322B]/40 font-mono-code text-[11px] text-[#E9CF7C]">
                      <Award className="w-3 h-3 text-[#E4473E]" />
                      {entry.badge}
                    </span>
                  </div>
                  <HankoSeal char={entry.hanziRank} size="sm" />
                </div>

                {/* Title & Subtitles */}
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5EDE0] mb-2">
                  {entry.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4 text-sm">
                  {entry.location && (
                    <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#B8AA97]">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {entry.location}
                    </span>
                  )}
                  {entry.role && (
                    <span className="font-editorial italic text-base text-[#E9CF7C]">
                      {entry.role}
                    </span>
                  )}
                </div>

                <p className="text-[#CFC3B2] text-sm sm:text-base leading-relaxed max-w-3xl">
                  {entry.description}
                </p>

                {/* Retained Photo Gallery Strip */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {entry.photos.map((photo, photoIdx) => {
                    const isTallScreenshot = photo.src.includes("fbss.png");
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => onOpenLightbox(entry.photos, photoIdx)}
                        className="group relative aspect-[4/3] rounded-[3px] overflow-hidden border border-[#D4AF37]/25 bg-[#0F0C10] cursor-zoom-in text-left focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                            isTallScreenshot
                              ? "object-contain p-1 bg-[#18191A]"
                              : "object-cover object-top"
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A0C]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-2.5">
                          <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#F5EDE0]">
                            {isTallScreenshot ? "Official List" : `Photo ${photoIdx + 1}`}
                          </span>
                          <Expand className="w-3.5 h-3.5 text-[#E9CF7C]" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
