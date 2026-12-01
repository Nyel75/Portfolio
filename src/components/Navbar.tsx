import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Menu, Sparkles, X } from "lucide-react";
import { NAV_CHAPTERS, PROFILE } from "../data/portfolioData";
import { HankoSeal } from "./OrientalMotifs";

interface NavbarProps {
  activeSection: string;
  particlesEnabled: boolean;
  onToggleParticles: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  particlesEnabled,
  onToggleParticles,
  onOpenResume,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = NAV_CHAPTERS.filter((c) => c.id !== "top");

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const top =
      id === "top"
        ? 0
        : target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0A0C]/88 backdrop-blur-xl border-b border-[#D4AF37]/25 shadow-[0_10px_40px_rgba(0,0,0,0.65)]"
          : "bg-gradient-to-b from-[#0B0A0C]/85 via-[#0B0A0C]/45 to-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[74px] flex items-center justify-between gap-3">
        {/* Brand Monogram + Red Hanko Seal */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, "top")}
          className="flex items-center gap-3 group shrink-0"
        >
          <HankoSeal
            char={PROFILE.sealChar}
            size="sm"
            className="transition-transform duration-300 group-hover:rotate-6"
          />
          <div className="leading-none">
            <span className="font-display text-xl font-bold tracking-[0.14em] text-[#F5EDE0]">
              {PROFILE.monogram}
              <span className="text-[#C8322B]">.</span>
            </span>
            <span className="hidden sm:block font-mono-code text-[10px] tracking-[0.2em] text-[#D4AF37]/80 uppercase mt-0.5">
              QA &amp; Web Dev
            </span>
          </div>
        </a>

        {/* Desktop Chapter Links */}
        <nav
          className="hidden lg:flex items-center gap-4 xl:gap-6"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-2 flex items-center gap-1.5 font-mono-code text-[11px] xl:text-xs uppercase tracking-[0.1em] transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#F5EDE0]"
                    : "text-[#B8AA97] hover:text-[#F5EDE0]"
                }`}
              >
                <span className="font-hanzi text-[11px] text-[#C8322B]">
                  {item.hanzi}
                </span>
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-blade"
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-gradient-to-r from-[#C8322B] via-[#D4AF37] to-[#C8322B]"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] font-mono-code text-[11px] uppercase tracking-wider border border-[#C8322B]/55 bg-[#C8322B]/15 text-[#F5EDE0] hover:bg-[#C8322B] transition-all cursor-pointer"
            title="View & Save Updated Resume / CV"
          >
            <FileText className="w-3.5 h-3.5 text-[#E9CF7C]" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onToggleParticles}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] font-mono-code text-[11px] uppercase tracking-wider border transition-all cursor-pointer ${
              particlesEnabled
                ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E9CF7C] hover:bg-[#D4AF37]/20"
                : "border-white/15 bg-white/5 text-[#8A7C6B] hover:text-[#F5EDE0]"
            }`}
            title="Toggle floating plum blossom petals and lantern embers"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {particlesEnabled ? "Petals On" : "Petals Off"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[3px] border border-[#D4AF37]/30 bg-[#19151A]/80 text-[#F5EDE0] cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Scroll Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-[#121014]/97 backdrop-blur-xl border-b border-[#D4AF37]/25 px-6 pb-6 pt-2"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col divide-y divide-[#D4AF37]/15">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`py-3.5 flex items-center justify-between font-mono-code text-xs uppercase tracking-[0.14em] ${
                      isActive ? "text-[#E9CF7C]" : "text-[#B8AA97]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-hanzi text-sm text-[#C8322B]">
                        {item.hanzi}
                      </span>
                      {item.label}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#C8322B]" />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
