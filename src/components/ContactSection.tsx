import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText, Send } from "lucide-react";
import { CONTACTS } from "../data/portfolioData";
import { HankoSeal, ScrollCorners, SectionHeading } from "./OrientalMotifs";

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenResume,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [messageText, setMessageText] = useState("");
  const [dispatchedNote, setDispatchedNote] = useState(false);

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleQuickDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      messageText.trim() ||
        "Hello Renniel, I saw your portfolio and would like to discuss an opportunity."
    );
    window.location.href = `mailto:renniellomibao7@gmail.com?subject=${subject}&body=${body}`;
    setDispatchedNote(true);
    window.setTimeout(() => setDispatchedNote(false), 3200);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <SectionHeading
        index="07"
        hanzi="縁"
        title="Contact"
        subtitle="Open to QA Automation, Performance Engineering, and Web Development collaborations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Invitation & Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7 scroll-panel rounded-[4px] p-7 sm:p-9 relative"
        >
          <ScrollCorners />

          <p className="font-editorial text-2xl sm:text-3xl text-[#F5EDE0] leading-snug mb-6">
            Looking for a QA Engineer or Web Developer who bridges automation
            precision, security testing, and clean front-end craft? I&apos;d
            like to hear from you.
          </p>

          <div className="mb-6">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[3px] border border-[#D4AF37]/45 bg-[#19151A] font-mono-code text-xs uppercase tracking-[0.14em] text-[#E9CF7C] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#E4473E]" />
              <span>View / Save Updated Resume (PDF)</span>
            </button>
          </div>

          <div className="divide-y divide-[#D4AF37]/15">
            {CONTACTS.map((channel) => (
              <div
                key={channel.label}
                className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 group"
              >
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 flex-1 min-w-0"
                >
                  <HankoSeal char={channel.hanzi} size="sm" />
                  <div className="min-w-0">
                    <span className="block font-mono-code text-[10px] uppercase tracking-[0.18em] text-[#699B87]">
                      {channel.label}
                    </span>
                    <span className="block text-sm sm:text-base text-[#F5EDE0] group-hover:text-[#E9CF7C] transition-colors truncate">
                      {channel.display}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {channel.copyValue && (
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(channel.copyValue!)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-[#D4AF37]/30 bg-[#1B161C] font-mono-code text-[11px] text-[#E9CF7C] hover:border-[#D4AF37] transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#699B87]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  )}
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    aria-label={`Open ${channel.label}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-[2px] border border-[#D4AF37]/25 text-[#B8AA97] hover:text-[#F5EDE0] hover:border-[#D4AF37] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Quick Scroll Dispatch Composer */}
        <motion.form
          onSubmit={handleQuickDispatch}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="lg:col-span-5 scroll-panel rounded-[4px] p-7 sm:p-8 relative space-y-5"
        >
          <ScrollCorners />

          <div className="flex items-center justify-between border-b border-[#D4AF37]/15 pb-3.5">
            <span className="font-mono-code text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
              Send a Quick Dispatch
            </span>
            <span className="font-hanzi text-xs text-[#C8322B]">書簡</span>
          </div>

          <div>
            <label
              htmlFor="senderName"
              className="block font-mono-code text-[11px] uppercase tracking-wider text-[#B8AA97] mb-1.5"
            >
              Your Name
            </label>
            <input
              id="senderName"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. Alex Rivera"
              className="w-full px-3.5 py-2.5 rounded-[3px] bg-[#0D0B0E] border border-[#D4AF37]/25 text-sm text-[#F5EDE0] placeholder:text-[#6E6256] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label
              htmlFor="messageText"
              className="block font-mono-code text-[11px] uppercase tracking-wider text-[#B8AA97] mb-1.5"
            >
              Message
            </label>
            <textarea
              id="messageText"
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Tell me about the role, project, or collaboration..."
              className="w-full px-3.5 py-2.5 rounded-[3px] bg-[#0D0B0E] border border-[#D4AF37]/25 text-sm text-[#F5EDE0] placeholder:text-[#6E6256] focus:outline-none focus:border-[#D4AF37] resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[3px] bg-gradient-to-r from-[#C8322B] to-[#A6211B] text-[#F5EDE0] font-mono-code text-xs uppercase tracking-[0.16em] border border-[#E4473E]/60 hover:brightness-110 transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Open Email Dispatch</span>
          </button>

          {dispatchedNote && (
            <p className="text-center font-mono-code text-[11px] text-[#699B87]">
              Opening your mail client addressed to renniellomibao7@gmail.com
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
};
