"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { IconBrandMark, IconDownload, IconCommand } from "./Icons";
import { openCommandPalette } from "./command/CommandPalette";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const checkModal = () => {
      setIsModalOpen(document.body.classList.contains("modal-open"));
    };

    // Check initially
    checkModal();

    const observer = new MutationObserver(checkModal);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const sections = ["hero", "about", "work", "experience", "contact"];
      const scrollPosition = scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    // Execute immediately on mount to recognize scroll position on reload
    handleScroll();
    const rafId = requestAnimationFrame(handleScroll);
    const timerId = setTimeout(handleScroll, 100);

    // If arriving at a direct route like /about, /work, etc., smooth scroll to that section
    const cleanPath = window.location.pathname.replace(/^\//, "");
    const targetId = cleanPath || window.location.hash.replace(/^#/, "");
    if (targetId && ["about", "work", "experience", "contact"].includes(targetId)) {
      setTimeout(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { label: "About", href: "/about", id: "about" },
    { label: "Work", href: "/work", id: "work" },
    { label: "Experience", href: "/experience", id: "experience" },
    { label: "Contact", href: "/contact", id: "contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    if (typeof window !== "undefined") {
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", href);
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== "undefined") {
      const el = document.getElementById("hero");
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", "/");
      }
    }
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mounted && !isModalOpen
        ? "translate-y-0 opacity-100"
        : "-translate-y-full opacity-0 pointer-events-none"
        } ${isScrolled
          ? "bg-[#F1EFE8] border-b border-[#171717]/20 py-3 sm:py-2.5"
          : "bg-transparent py-4 sm:py-5 border-b border-transparent"
        }`}
    >
      <div className="max-w-5xl lg:max-w-6xl mx-auto px-4 min-[380px]:px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          onClick={handleLogoClick}
          className="group flex items-center gap-2.5 sm:gap-3 text-left focus:outline-none transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          <IconBrandMark className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 transition-transform duration-300 group-hover:-rotate-3" />
          <div>
            <div className="font-display font-bold text-xl sm:text-2xl text-[#171717] tracking-tight">
              <span className="text-[#D92D27] transition-colors group-hover:text-[#D92D27]">Saviour</span>{" "}
              <span className="transition-colors group-hover:text-[#D92D27]">Bassey</span>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 px-3 py-1.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.id)}
                className={`relative py-1 text-xs font-medium transition-colors duration-200 ${isActive
                  ? "text-[#D92D27] font-semibold animated-underline"
                  : "text-[#66645D] hover:text-[#171717] animated-underline"
                  }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions: Command Palette Trigger & Desktop Resume Button */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={openCommandPalette}
            className={`flex items-center justify-center p-2 hover:text-[#171717] transition-all duration-200 cursor-pointer hover:scale-110 active:scale-95 ${isScrolled? "text-[#66645D]" : "text-[#171717]"}`}
            aria-label="Open command palette (Cmd+K)"
            title="Command Palette (Cmd+K)"
          >
            <IconCommand className="w-4 h-4 text-current transition-transform duration-200" />
          </button>

          <a
            href="/resume"
            className={`hidden sm:flex btn-tactile group items-center gap-1.5 text-xs font-display font-medium text-[#F1EFE8] bg-[#171717] px-4 py-2 sm:px-5 transition-all duration-200 ${isScrolled ? "hover:bg-[#D92D27]" : "-hover:translate-y-0.5 hover:scale-102"}`}
          >
            <IconDownload className={`w-3.5 h-3.5 text-[#D92D27] transition-transform duration-200 group-hover:translate-y-0.5  ${isScrolled && "group-hover:text-[#171717]" }`} />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
}
