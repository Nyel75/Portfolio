import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Expand, MapPin, Plus } from "lucide-react";
import { LightboxImage, THESIS } from "../data/portfolioData";
import { ScrollCorners, SectionHeading } from "./OrientalMotifs";

interface ThesisSectionProps {
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export const ThesisSection: React.FC<ThesisSectionProps> = ({
  onOpenLightbox,
}) => {
  const [activeZoneId, setActiveZoneId] = useState<string>("B");
  const cardRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Subtle internal image parallax inside the map cartography frame
  const mapParallaxY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const activeZone =
    THESIS.zones.find((z) => z.id === activeZoneId) ?? THESIS.zones[0];

  return (
    <section
      id="thesis"
      className="relative py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <SectionHeading
        index="04"
        hanzi="図"
        title="Thesis Project"
        subtitle="Mapping real cemetery grounds into an interactive digital legend for visiting families."
      />

      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="relative scroll-panel rounded-[4px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        <ScrollCorners />

        {/* Left: Interactive 2D Map Frame (Retained image/map.png) */}
        <div className="lg:col-span-5 bg-[#110E12] border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20 flex flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] uppercase tracking-[0.14em] text-[#E9CF7C]">
              <Compass className="w-3.5 h-3.5 text-[#C8322B]" />
              Interactive 2D Map Preview
            </span>
            <button
              type="button"
              onClick={() => onOpenLightbox([THESIS.mapImage], 0)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] border border-[#D4AF37]/30 bg-[#1B161C] text-[11px] font-mono-code text-[#F5EDE0] hover:border-[#D4AF37] hover:text-[#E9CF7C] transition-colors cursor-pointer"
            >
              <Expand className="w-3 h-3" />
              Enlarge
            </button>
          </div>

          {/* Crisp Retained Map Image with subtle scroll parallax & interactive zone markers */}
          <div
            onClick={() => onOpenLightbox([THESIS.mapImage], 0)}
            className="relative rounded-[3px] overflow-hidden border border-[#D4AF37]/30 bg-white aspect-square cursor-zoom-in group"
          >
            <motion.img
              style={{ y: mapParallaxY, scale: 1.04 }}
              src={THESIS.mapImage.src}
              alt={THESIS.mapImage.alt}
              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.06]"
            />

            {/* Interactive Zone Ping Markers */}
            {THESIS.zones.map((zone) => {
              const isSelected = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveZoneId(zone.id);
                  }}
                  style={{
                    left: `${zone.xPercent}%`,
                    top: `${zone.yPercent}%`,
                  }}
                  aria-label={`Inspect ${zone.label}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center font-mono-code text-[11px] font-bold transition-all cursor-pointer shadow-lg ${
                    isSelected
                      ? "bg-[#C8322B] text-[#F5EDE0] scale-125 ring-4 ring-[#C8322B]/35 z-20"
                      : "bg-[#0B0A0C]/85 text-[#E9CF7C] border border-[#D4AF37]/70 hover:scale-110 z-10"
                  }`}
                >
                  {zone.id}
                </button>
              );
            })}
          </div>

          {/* Zone Legend Bar */}
          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {THESIS.zones.map((zone) => {
                const active = zone.id === activeZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveZoneId(zone.id)}
                    className={`px-2.5 py-1 rounded-[2px] font-mono-code text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#C8322B] border-[#E4473E] text-[#F5EDE0]"
                        : "bg-[#19151B] border-[#D4AF37]/20 text-[#B8AA97] hover:text-[#F5EDE0]"
                    }`}
                  >
                    {zone.label}
                  </button>
                );
              })}
            </div>
            <div className="p-3 rounded-[3px] bg-[#18131A] border border-[#D4AF37]/20 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#E4473E] shrink-0 mt-0.5" />
              <p className="text-xs text-[#CFC3B2] leading-relaxed">
                <strong className="text-[#E9CF7C]">{activeZone.label}:</strong>{" "}
                {activeZone.summary}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Thesis Narrative, Features & Stack */}
        <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-8">
          <div>
            <span className="inline-block font-mono-code text-[11px] tracking-[0.16em] uppercase text-[#699B87] px-3 py-1 rounded-[2px] border border-[#699B87]/35 bg-[#699B87]/10 mb-4">
              {THESIS.period}
            </span>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5EDE0] mb-4">
              {THESIS.title}
            </h3>

            <p className="text-[#CFC3B2] text-base leading-relaxed mb-8">
              {THESIS.description}
            </p>

            {/* Key Features */}
            <div className="space-y-4">
              {THESIS.features.map((feat) => (
                <div
                  key={feat.title}
                  className="flex items-start gap-3.5 p-4 rounded-[3px] bg-[#110E13]/85 border border-[#D4AF37]/15 hover:border-[#D4AF37]/35 transition-colors"
                >
                  <span className="w-6 h-6 rounded-[2px] bg-[#C8322B]/20 border border-[#C8322B]/45 text-[#E4473E] flex items-center justify-center shrink-0 mt-0.5">
                    <Plus className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <h4 className="font-semibold text-[#F5EDE0] text-sm sm:text-base">
                      {feat.title}
                    </h4>
                    <p className="text-sm text-[#B8AA97] mt-0.5 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div className="pt-6 border-t border-[#D4AF37]/18">
            <span className="block font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#8A7C6B] mb-3">
              Production Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {THESIS.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-[2px] font-mono-code text-xs tracking-wider text-[#E9CF7C] bg-[#1B161C] border border-[#D4AF37]/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
