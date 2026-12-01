import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Building2, ExternalLink, MapPin } from "lucide-react";
import { EXPERIENCES } from "../data/portfolioData";
import { HankoSeal, ScrollCorners, SectionHeading } from "./OrientalMotifs";

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const watermarkY = useTransform(scrollYProgress, [0, 1], ["-15%", "20%"]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Parallax Background Calligraphy Watermark */}
      <motion.div
        style={{ y: watermarkY }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-6 top-10 font-hanzi text-[14rem] sm:text-[19rem] leading-none text-[#D4AF37]/[0.035] font-bold"
      >
        歴
      </motion.div>

      <SectionHeading
        index="02"
        hanzi="歴"
        title="Experience"
        subtitle="From decentralized Web3 hackathons to enterprise QA automation and performance engineering."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {EXPERIENCES.map((exp, idx) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: idx * 0.1 }}
            className="relative scroll-panel scroll-panel-hover rounded-[4px] p-7 sm:p-8 flex flex-col justify-between gap-6"
          >
            <ScrollCorners />

            <div>
              {/* Top Period + Seal */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#C8322B]/15 border border-[#C8322B]/40 font-mono-code text-[11px] tracking-[0.12em] text-[#E9CF7C]">
                    <Briefcase className="w-3.5 h-3.5 text-[#E4473E]" />
                    {exp.employmentType}
                  </span>
                  <span className="font-mono-code text-xs tracking-[0.12em] text-[#699B87] uppercase">
                    {exp.period}
                  </span>
                </div>
                <HankoSeal char={exp.hanziStamp} size="sm" />
              </div>

              {/* Role & Company */}
              <h3 className="font-display text-2xl font-bold text-[#F5EDE0] mb-1.5">
                {exp.role}
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4">
                {exp.companyUrl ? (
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-editorial italic text-xl text-[#E9CF7C] hover:underline"
                  >
                    <Building2 className="w-4 h-4 text-[#D4AF37]" />
                    <span>{exp.company}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-editorial italic text-xl text-[#E9CF7C]">
                    <Building2 className="w-4 h-4 text-[#D4AF37]" />
                    {exp.company}
                  </span>
                )}

                <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#B8AA97]">
                  <MapPin className="w-3.5 h-3.5 text-[#C8322B]" />
                  {exp.location}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#CFC3B2] leading-relaxed mb-5">
                {exp.summary}
              </p>

              {/* Key Bullet Points */}
              <ul className="space-y-3">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#B8AA97] leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skill Tags */}
            <div className="pt-5 border-t border-[#D4AF37]/15 flex flex-wrap gap-2">
              {exp.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-[2px] font-mono-code text-[11px] text-[#E9CF7C] bg-[#110E13] border border-[#D4AF37]/25"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
