"use client";

import React, { useState } from "react";
import { personalData } from "@/data/personal";
import { IconArrowUpRight, IconCheck, IconCopy, IconDownload, IconGithub, IconLinkedin, IconMail } from "./Icons";
import { useSectionScale } from "@/hooks/useSectionScale";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedDraft, setCopiedDraft] = useState(false);
  const sectionRef = useSectionScale();

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personalData.contact.email);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSendEmail = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const subject = `Opportunity / Inquiry from ${name.trim() || "Portfolio Visitor"}`;
    const bodyContent = `${message.trim() || "Hi Saviour, I'd like to connect regarding an opportunity."}\n\n—\nFrom: ${name.trim() || "Visitor"}${email.trim() ? ` (${email.trim()})` : ""}`;

    const mailtoUrl = `mailto:${personalData.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyContent)}`;
    window.location.href = mailtoUrl;
  };

  const copyDraft = async () => {
    const textToCopy = `${message.trim() || "Hi Saviour, I'd like to connect."}\n\n—\n${name.trim() || "Visitor"}${email.trim() ? ` (${email.trim()})` : ""}`;
    await navigator.clipboard.writeText(textToCopy);
    setCopiedDraft(true);
    window.setTimeout(() => setCopiedDraft(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-16 sm:py-20 md:py-28 lg:py-32 will-change-transform"
    >
      <div
        className="reveal-on-scroll relative overflow-hidden border-y border-[#171717]/20 bg-[#E9E6DD] px-4 py-6 min-[380px]:px-6 min-[380px]:py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-16"
      >
        <div className="relative z-10 grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div className="flex flex-col justify-between gap-8 sm:gap-10">
            <div>
              <h2 className="mt-4 sm:mt-5 max-w-md font-display text-3xl min-[360px]:text-4xl font-bold leading-[1] tracking-[-0.045em] text-[#171717] sm:text-5xl">
                Have a good problem?
                <span className="block text-[#D92D27]">Let&apos;s make it clear.</span>
              </h2>
              <p className="mt-4 sm:mt-6 max-w-sm text-xs min-[380px]:text-sm leading-relaxed text-[#66645D] sm:text-base">
                I&apos;m looking for the kind of work where thoughtful systems and careful execution genuinely matter.
              </p>
            </div>

            {/* <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#171717]/10 bg-[#171717]/[0.045] px-3 py-2 text-[11px] font-mono text-[#66645D] transition-all duration-300 hover:border-[#171717]/25 hover:scale-[1.02]">
              <span className="rounded-full bg-[#D92D27]/15 px-2 py-0.5 text-[#D92D27]">Based</span>
              {personalData.contact.location}
            </div> */}
          </div>

          <div className="flex flex-col justify-end">
            <a
              href={`mailto:${personalData.contact.email}?subject=Opportunity%20Inquiry%20%E2%80%94%20Saviour%20Bassey`}
              className="group mt-3 sm:mt-4 inline-flex w-fit max-w-full items-center gap-2 font-display text-base min-[360px]:text-lg min-[420px]:text-xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-[#171717] transition-colors duration-300 hover:text-[#D92D27]"
            >
              <span className="whitespace-nowrap">{personalData.contact.email}</span>
              <IconArrowUpRight className="h-5 w-5 sm:h-7 sm:w-7 lg:h-8 lg:w-8 shrink-0 self-center sm:self-start text-[#D92D27] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            {/* Minimal Underlined Contact Form */}
            <form onSubmit={handleSendEmail} className="mt-8 space-y-6 sm:space-y-7">
              <div>
                <label htmlFor="inquiry-name" className="block text-[10.5px] font-mono uppercase tracking-widest text-[#66645D]/60">
                  NAME
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  style={{ outline: "none", boxShadow: "none" }}
                  className="w-full bg-transparent border-b border-[#171717]/15 focus:border-[#171717]/60 py-2.5 text-sm text-[#171717] placeholder-[#66645D]/30 transition-colors focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="inquiry-email" className="block text-[10.5px] font-mono uppercase tracking-widest text-[#66645D]/60">
                  EMAIL
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  style={{ outline: "none", boxShadow: "none" }}
                  className="w-full bg-transparent border-b border-[#171717]/15 focus:border-[#171717]/60 py-2.5 text-sm text-[#171717] placeholder-[#66645D]/30 transition-colors focus:outline-none"
                />
              </div>

              <div className="mb-1">
                <label htmlFor="inquiry-message" className="block text-[10.5px] font-mono uppercase tracking-widest text-[#66645D]/60">
                  WHAT ARE YOU BUILDING?
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="A short note about the project, timeline, and budget."
                  style={{ outline: "none", boxShadow: "none" }}
                  className="w-full bg-transparent border-b border-[#171717]/15 focus:border-[#171717]/60 py-2.5 text-sm text-[#171717] placeholder-[#66645D]/30 transition-colors focus:outline-none resize-none leading-relaxed"
                />
              </div>

              {/* Action Bar */}
              <div className="pt-2 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  className="btn-tactile inline-flex items-center gap-2 px-6 py-2.5 bg-[#171717] text-[#F1EFE8] font-medium text-xs sm:text-sm hover:bg-[#D92D27] transition-colors duration-200 cursor-pointer"
                >
                  <span>Send message</span>
                  <IconArrowUpRight className="w-3.5 h-3.5 text-[#F1EFE8]" />
                </button>

                {message.trim() && (
                  <button
                    type="button"
                    onClick={copyDraft}
                    className="text-[11px] font-mono text-[#66645D]/70 hover:text-[#171717] transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    {copiedDraft ? (
                      <>
                        <IconCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <span>Copy note</span>
                    )}
                  </button>
                )}
              </div>
            </form>

            {/* Quick Actions (Copy, View CV, Elsewhere) */}
            <div className="mt-5 grid gap-3 border-t border-[#171717]/10 pt-5 sm:grid-cols-3">
              {/* Copy Email Button */}
              <button
                type="button"
                onClick={copyEmail}
                className="btn-tactile group flex items-center justify-between border border-[#171717]/15 px-4 py-3.5 text-left transition-colors duration-200 hover:bg-[#171717]"
              >
                <span>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-[#66645D]">Email</span>
                  <span className="mt-1 block text-sm font-medium text-[#171717] transition-colors group-hover:text-[#F1EFE8]">
                    {copiedEmail ? "Copied to clipboard!" : "Copy address"}
                  </span>
                </span>
                {copiedEmail ? (
                  <IconCheck className="h-4 w-4 text-emerald-400 animate-check-pop" />
                ) : (
                  <IconCopy className="h-4 w-4 text-[#D92D27] transition-transform duration-300 group-hover:scale-110" />
                )}
              </button>

              {/* View CV Button */}
              <a
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile group flex items-center justify-between border border-[#171717]/15 px-4 py-3.5 transition-colors duration-200 hover:bg-[#171717]"
              >
                <span>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-[#66645D]">Profile</span>
                  <span className="mt-1 block text-sm font-medium text-[#171717] transition-colors group-hover:text-[#F1EFE8]">View Resume & CV</span>
                </span>
                <IconDownload className="h-4 w-4 text-[#D92D27] transition-transform duration-300 group-hover:translate-y-1" />
              </a>

              {/* Social Links */}
              <div className="flex items-center justify-between border border-[#171717]/15 px-4 py-3.5">
                <span>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-[#66645D]">Elsewhere</span>
                  <span className="mt-1 block text-sm font-medium text-[#171717]">Find my work</span>
                </span>
                <span className="flex gap-2">
                  <a
                    className="btn-tactile rounded-full p-1.5 text-[#66645D] transition-all duration-300 hover:bg-[#171717]/10 hover:text-[#171717] hover:scale-115 hover:rotate-6"
                    href="https://github.com/Bassey-Saviour"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <IconGithub className="h-4 w-4" />
                  </a>
                  <a
                    className="btn-tactile rounded-full p-1.5 text-[#66645D] transition-all duration-300 hover:bg-[#171717]/10 hover:text-[#171717] hover:scale-115 hover:-rotate-6"
                    href="https://www.linkedin.com/in/saviour-bassey-323061330"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <IconLinkedin className="h-4 w-4" />
                  </a>
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#66645D]/75">
              <IconMail className="h-3.5 w-3.5 text-[#D92D27]" />
              Replies usually land within a day.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
