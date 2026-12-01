import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Cloud,
  Code2,
  Database,
  Gauge,
  GitBranch,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  TestTube2,
} from "lucide-react";
import { SKILL_CATEGORIES, SkillItem } from "../data/portfolioData";
import { ScrollCorners, SectionHeading } from "./OrientalMotifs";

const renderSkillIcon = (item: SkillItem) => {
  if (item.iconClass) {
    return <i className={`${item.iconClass} text-lg`} />;
  }

  switch (item.iconKey) {
    case "playwright":
      return <TestTube2 className="w-4 h-4 text-[#699B87]" />;
    case "k6":
      return <Gauge className="w-4 h-4 text-[#E9CF7C]" />;
    case "burp":
      return <ShieldAlert className="w-4 h-4 text-[#E4473E]" />;
    case "devtools":
      return <Terminal className="w-4 h-4 text-[#7DD3FC]" />;
    case "github":
      return <GitBranch className="w-4 h-4 text-[#F5EDE0]" />;
    case "security":
      return <ShieldCheck className="w-4 h-4 text-[#699B87]" />;
    case "cloud":
      return <Cloud className="w-4 h-4 text-[#7DD3FC]" />;
    case "database":
      return <Database className="w-4 h-4 text-[#E9CF7C]" />;
    case "code":
      return <Code2 className="w-4 h-4 text-[#E9CF7C]" />;
    default:
      return <Layers className="w-3.5 h-3.5 text-[#699B87]" />;
  }
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const watermarkY = useTransform(scrollYProgress, [0, 1], ["16%", "-18%"]);

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Parallax Background Calligraphy Watermark */}
      <motion.div
        style={{ y: watermarkY }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute -left-8 top-12 font-hanzi text-[14rem] sm:text-[19rem] leading-none text-[#C8322B]/[0.04] font-bold"
      >
        技
      </motion.div>

      <SectionHeading
        index="03"
        hanzi="技"
        title="Skills & Arsenal"
        subtitle="Tools tempered across E2E automation, load testing, security diagnostics, and full-stack web engineering."
      />

      {/* Interactive Discipline Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        {[
          { id: "all", label: "All Disciplines", hanzi: "全" },
          ...SKILL_CATEGORIES.map((c) => ({
            id: c.id,
            label: c.title,
            hanzi: c.hanzi,
          })),
        ].map((tab) => {
          const active = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCategory(tab.id)}
              className={`relative px-4 py-2 rounded-[3px] font-mono-code text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer flex items-center gap-2 ${
                active
                  ? "text-[#F5EDE0] border-[#D4AF37]/60"
                  : "text-[#B8AA97] border-[#D4AF37]/20 bg-[#151116]/70 hover:text-[#F5EDE0] hover:border-[#D4AF37]/40"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skill-filter-pill"
                  className="absolute inset-0 -z-10 rounded-[3px] bg-gradient-to-r from-[#C8322B]/85 to-[#99221C]/85"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              <span className="font-hanzi text-xs text-[#E9CF7C]">
                {tab.hanzi}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dojo Skill Scrolls Grid */}
      <div
        className={`grid grid-cols-1 gap-6 ${
          visibleCategories.length === 1
            ? "md:grid-cols-1 max-w-2xl"
            : "sm:grid-cols-2 lg:grid-cols-4"
        }`}
      >
        {visibleCategories.map((category, idx) => (
          <motion.article
            key={category.id}
            layout
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className="relative scroll-panel scroll-panel-hover rounded-[4px] p-6 flex flex-col justify-between group"
          >
            <ScrollCorners />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono-code text-[10px] tracking-[0.2em] uppercase text-[#E4473E] px-2 py-0.5 border border-[#C8322B]/40 bg-[#C8322B]/10 rounded-[2px]">
                  {category.legend}
                </span>
                <span className="font-hanzi text-xl text-[#D4AF37]/70 group-hover:text-[#D4AF37] transition-colors">
                  {category.hanzi}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#F5EDE0] mb-1.5">
                {category.title}
              </h3>
              <p className="text-xs text-[#B8AA97] leading-relaxed mb-6">
                {category.subtitle}
              </p>

              <ul className="space-y-3">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="p-2.5 rounded-[3px] bg-[#0F0C10]/85 border border-[#D4AF37]/12 hover:border-[#D4AF37]/35 transition-colors flex items-start gap-3"
                  >
                    <div className="w-7 h-7 rounded-[2px] bg-[#1A151B] border border-white/5 flex items-center justify-center shrink-0 mt-0.5">
                      {renderSkillIcon(item)}
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono-code text-sm font-medium text-[#F5EDE0]">
                        {item.name}
                      </span>
                      <span className="block text-[11px] text-[#8A7C6B] leading-snug mt-0.5">
                        {item.detail}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
