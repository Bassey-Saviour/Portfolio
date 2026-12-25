"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { personalData } from "@/data/personal";
import CurrentlyWidget from "./CurrentlyWidget";
import { useSectionScale } from "@/hooks/useSectionScale";

const footerLinks = [
  { label: "About", href: "/about", id: "about" },
  { label: "Work", href: "/work", id: "work" },
  { label: "Experience", href: "/experience", id: "experience" },
  { label: "Top", href: "/", id: "hero" },
];

export default function Footer() {
  const [lagosTime, setLagosTime] = useState("");
  const footerRef = useSectionScale({
    isTerminal: true,
    minScale: 0.88,
    entryStart: 0.98,
    entryEnd: 0.70,
    translateY: 28,
  });

  useEffect(() => {
    const updateTime = () =>
      setLagosTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    updateTime();
    const interval = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden pb-8 pt-8 md:pt-5 section-rule will-change-transform"
    >
      {/* Personality & Vibe Widget Deck */}
      <CurrentlyWidget />

      {/* Quiet typographic signature */}
      <div
        className="relative flex items-center justify-center select-none pt-3 sm:pt-5 overflow-hidden w-full max-w-full"
      >
        <span aria-hidden="true" className="font-display text-[clamp(2.8rem,12vw,11rem)] font-extrabold leading-[0.78] tracking-[-0.06em] text-[#171717]/[0.05]">SAVIOUR</span>
      </div>

      <div className="reveal-on-scroll relative z-10 mt-6 flex flex-col gap-8 border-t border-[#171717]/10 pt-6 sm:mt-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/"
            onClick={(e) => {
              if (typeof window !== "undefined") {
                const el = document.getElementById("hero");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth" });
                  window.history.pushState(null, "", "/");
                }
              }
            }}
            className="group font-display text-xl font-bold tracking-tight text-[#171717] transition-colors duration-300 hover:text-[#D92D27] inline-block"
          >
            Saviour
            <span className="text-[#D92D27] inline-block transition-transform duration-300 group-hover:scale-125">
              .
            </span>
          </Link>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#66645D]">
            Systems, product, and the space where they become useful.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono text-[#66645D]"
        >
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                if (typeof window !== "undefined") {
                  const el = document.getElementById(link.id);
                  if (el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: "smooth" });
                    window.history.pushState(null, "", link.href);
                  }
                }
              }}
              className="animated-underline transition-colors duration-200 hover:text-[#171717]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-1 text-xs font-mono text-[#66645D] sm:text-right">
          <span className="flex items-center gap-2 sm:justify-end">
            Lagos, NG - {lagosTime || "WAT"}
          </span>
          <span>
            © {new Date().getFullYear()} {personalData.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
