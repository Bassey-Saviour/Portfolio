"use client";

import React, { useEffect, useState } from "react";

interface SectionNode {
  id: string;
  label: string;
}

const SECTIONS: SectionNode[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Focus" },
  { id: "tools", label: "Stack" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function SectionTracker() {
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const scrollBottom = scrollY + windowHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near page bottom, activate contact
      if (docHeight - scrollBottom < 100) {
        setActiveSection("contact");
        return;
      }

      // Check section offsets
      const scrollPosition = scrollY + windowHeight * 0.38;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeSection);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const targetPath = id === "hero" ? "/" : `/${id}`;
      window.history.pushState(null, "", targetPath);
    }
  };

  return (
    <aside
      aria-label="Section navigation"
      className="tracker-enter hidden md:flex fixed bottom-8 right-2.5 md:right-3.5 lg:right-5 z-40 flex-col items-end pointer-events-auto select-none"
    >
      <div className="relative py-2 pr-2.5 flex flex-col items-end gap-4.5 opacity-75 hover:opacity-100 transition-opacity duration-300">
        {/* Delicate vertical spine line on the right */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-3 bottom-3 w-px bg-[#171717]/20"
        />

        {SECTIONS.map((section, idx) => {
          const isActive = section.id === activeSection;
          const isPassed = activeIndex > idx;
          const sectionPath = section.id === "hero" ? "/" : `/${section.id}`;

          return (
            <a
              key={section.id}
              href={sectionPath}
              onClick={(e) => scrollToSection(e, section.id)}
              className="group flex items-center justify-end gap-3 cursor-pointer py-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D92D27]/40 transition-transform duration-200"
            >
              {/* Section label with persistent padding and chill spring pill entrance */}
              <div className="relative flex items-center justify-end">
                <span
                  className={`relative z-10 inline-block py-1 text-[11px] font-display transition-colors duration-200 select-none ${
                    isActive
                      ? "text-[#D92D27] font-semibold tracking-wide"
                      : isPassed
                      ? "text-[#66645D]/45 font-normal tracking-normal group-hover:text-[#171717]/80"
                      : "text-[#66645D]/20 font-normal tracking-normal group-hover:text-[#66645D]/60"
                  }`}
                >
                  {section.label}
                </span>
              </div>

              <div className="relative z-10 -mr-[3.5px] flex items-center justify-center">
                <span
                  className={`transition-all duration-350 block ${
                    isActive
                      ? "w-2 h-2 bg-[#D92D27]"
                      : isPassed
                      ? "w-1.5 h-1.5 bg-[#66645D]/40 group-hover:bg-[#D92D27]"
                      : "w-1.5 h-1.5 bg-[#171717]/20 group-hover:bg-[#66645D]"
                  }`}
                  style={{
                    transitionTimingFunction: "cubic-bezier(0.34, 1.38, 0.64, 1)",
                  }}
                />
              </div>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
