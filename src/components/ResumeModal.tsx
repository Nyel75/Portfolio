import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Printer, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CONTACTS,
  EXPERIENCES,
  PROFILE,
  SKILL_CATEGORIES,
  THESIS,
} from "../data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Updated Resume / CV"
          className="resume-print-overlay fixed inset-0 z-[110] bg-[#070608]/90 backdrop-blur-md overflow-y-auto p-3 sm:p-6 md:p-10 flex justify-center items-start"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="resume-sheet relative w-full max-w-4xl bg-[#FAF8F4] text-[#1A1816] rounded-[4px] shadow-[0_28px_80px_rgba(0,0,0,0.8)] border border-[#D4AF37]/40 overflow-hidden my-auto"
          >
            {/* Non-printable Action Bar */}
            <div className="no-print sticky top-0 z-10 bg-[#151116] text-[#F5EDE0] px-5 sm:px-7 py-3.5 border-b border-[#D4AF37]/25 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-code text-xs uppercase tracking-[0.16em] text-[#E9CF7C]">
                  Curriculum Vitae · Synced With LinkedIn
                </p>
                <p className="text-[11px] text-[#B8AA97]">
                  Print or save directly as a clean ATS-friendly PDF
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[3px] bg-gradient-to-r from-[#C8322B] to-[#A6211B] text-[#F5EDE0] font-mono-code text-xs uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="w-9 h-9 rounded-[3px] bg-[#221C22] border border-[#D4AF37]/30 text-[#F5EDE0] hover:bg-[#C8322B] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean Printable Resume Paper */}
            <div className="p-6 sm:p-10 md:p-12 space-y-6 text-[13.5px] leading-relaxed">
              {/* Header */}
              <header className="border-b-2 border-[#1A1816] pb-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-[#11100F]">
                    {PROFILE.firstName} {PROFILE.lastName}
                  </h1>
                  <span className="font-mono-code text-xs text-[#6B5B4A]">
                    Binmaley, Ilocos Region · Parañaque, NCR, Philippines
                  </span>
                </div>
                <p className="font-semibold text-[#9C231D] text-sm sm:text-base mt-1">
                  Quality Assurance Engineer · Test Automation &amp; Performance
                  Specialist · Web Developer
                </p>
                <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#3D3730] font-mono-code">
                  {CONTACTS.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                      className="hover:underline inline-flex items-center gap-1"
                    >
                      <span>{c.display}</span>
                    </a>
                  ))}
                </div>
              </header>

              {/* Summary */}
              <section>
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#9C231D] border-b border-[#D8CFC2] pb-1 mb-2.5">
                  Professional Summary
                </h2>
                <p className="text-[#2D2924]">{PROFILE.aboutLead}</p>
              </section>

              {/* Experience */}
              <section>
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#9C231D] border-b border-[#D8CFC2] pb-1 mb-3">
                  Experience
                </h2>
                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                        <h3 className="font-bold text-[#11100F] text-[15px]">
                          {exp.role} —{" "}
                          <span className="font-semibold text-[#3D3730]">
                            {exp.company} ({exp.employmentType})
                          </span>
                        </h3>
                        <span className="font-mono-code text-xs text-[#594E43]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs text-[#6B5B4A] mb-1.5">
                        {exp.location}
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-[#2D2924]">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section>
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#9C231D] border-b border-[#D8CFC2] pb-1 mb-2.5">
                  Education
                </h2>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                  <div>
                    <h3 className="font-bold text-[#11100F] text-[15px]">
                      Bachelor of Science in Computer Science
                    </h3>
                    <p className="text-[#3D3730]">
                      Virgen Milagrosa University Foundation · Grade: 91.61
                    </p>
                  </div>
                  <span className="font-mono-code text-xs text-[#594E43]">
                    AUG 2022 – MAY 2026
                  </span>
                </div>
              </section>

              {/* Selected Projects & Hackathons */}
              <section>
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#9C231D] border-b border-[#D8CFC2] pb-1 mb-2.5">
                  Key Projects &amp; Competitions
                </h2>
                <div className="space-y-2.5 text-[#2D2924]">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                      <strong className="text-[#11100F]">
                        {THESIS.title} (BSCS Thesis)
                      </strong>
                      <span className="font-mono-code text-xs text-[#594E43]">
                        FEB 2026 – APR 2026
                      </span>
                    </div>
                    <p>{THESIS.description}</p>
                    <p className="text-xs text-[#594E43] font-mono-code mt-0.5">
                      Stack: {THESIS.stack.join(" · ")} · Render &amp; TiDB Cloud
                    </p>
                  </div>
                  {ACHIEVEMENTS.slice(0, 3).map((ach) => (
                    <div key={ach.id}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                        <strong className="text-[#11100F]">
                          {ach.title} — {ach.badge}
                        </strong>
                        <span className="font-mono-code text-xs text-[#594E43]">
                          {ach.date}
                        </span>
                      </div>
                      <p>{ach.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Core Stack */}
              <section>
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#9C231D] border-b border-[#D8CFC2] pb-1 mb-2.5">
                  Core Technical Stack
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="text-xs sm:text-[13px]">
                      <strong className="text-[#11100F]">{cat.title}: </strong>
                      <span className="text-[#2D2924]">
                        {cat.items.map((i) => i.name).join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certifications */}
              <section>
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#9C231D] border-b border-[#D8CFC2] pb-1 mb-2.5">
                  Licenses, Certifications &amp; Honors
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-[13px] text-[#2D2924]">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id} className="flex items-start justify-between gap-2">
                      <span>
                        <strong className="text-[#11100F]">{cert.title}</strong>{" "}
                        — {cert.issuer}
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="no-print inline-flex items-center gap-0.5 ml-1 text-[#9C231D] hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </span>
                      <span className="font-mono-code text-[11px] text-[#594E43] shrink-0">
                        {cert.date}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
