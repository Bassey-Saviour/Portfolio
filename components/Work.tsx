"use client";

import React, { useState, useEffect, useRef } from "react";
import { workData, WorkItem } from "@/data/work";
import { useCardSpotlight } from "@/hooks/useCardSpotlight";
import ProjectCard from "./work/ProjectCard";
import DesignShowcaseModal from "./work/DesignShowcaseModal";

export default function Work() {
  const [toast, setToast] = useState<string | null>(null);
  const [showcaseItem, setShowcaseItem] = useState<WorkItem | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const { handleMouseMove } = useCardSpotlight();
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      setToast(null);
    }, 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Silky scroll-driven scale entrance for the header unit
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Dynamic scale entrance for the section header unit
          if (headerRef.current && sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            const startEntryY = windowHeight * 0.92;
            const endEntryY = windowHeight * 0.40;

            if (rect.top >= startEntryY) {
              headerRef.current.style.transform = "scale(0.75)";
              headerRef.current.style.opacity = "0.15";
            } else if (rect.top > endEntryY) {
              const entryProgress = Math.min(
                Math.max((startEntryY - rect.top) / (startEntryY - endEntryY), 0),
                1
              );
              const eased = Math.pow(entryProgress, 1.2);
              const scale = 0.75 + eased * 0.25;
              const opacity = 0.15 + eased * 0.85;

              headerRef.current.style.transform = `scale(${scale.toFixed(4)})`;
              headerRef.current.style.opacity = `${opacity.toFixed(3)}`;
            } else {
              headerRef.current.style.transform = "none";
              headerRef.current.style.opacity = "1";
            }
          }

          // Grounded "PROJECTS" Watermark Scroll Animation:
          // Centered with inset-x-0 text-center (strictly X = 0, zero left shift), scales smoothly in place
          if (watermarkRef.current && sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const isMob = window.innerWidth < 768;

            const startEntry = windowHeight * 0.95;
            const endEntry = windowHeight * 0.35;

            // On mobile, watermarks need higher opacity (0.11) to overcome small screens and glare
            const maxWmOpacity = isMob ? 0.11 : 0.055;
            const minWmOpacity = isMob ? 0.025 : 0.005;

            if (rect.top >= startEntry) {
              watermarkRef.current.style.opacity = `${minWmOpacity}`;
              watermarkRef.current.style.transform = "translate3d(0, 16px, 0) scale(0.94)";
            } else if (rect.top > endEntry) {
              const progress = Math.min(
                Math.max((startEntry - rect.top) / (startEntry - endEntry), 0),
                1
              );
              const eased = Math.pow(progress, 1.25);
              const scale = 0.94 + eased * 0.06; // 0.94 -> 1.00
              const translateY = (1 - eased) * 16;
              const opacity = minWmOpacity + eased * (maxWmOpacity - minWmOpacity);

              watermarkRef.current.style.opacity = `${opacity.toFixed(4)}`;
              watermarkRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
            } else {
              // Settled in center with gentle subtle vertical parallax (ONLY Y-axis, zero horizontal shift)
              const parallaxY = Math.max((rect.top - endEntry) * 0.04, -16);
              watermarkRef.current.style.opacity = `${maxWmOpacity}`;
              watermarkRef.current.style.transform = `translate3d(0, ${parallaxY.toFixed(1)}px, 0) scale(1.00)`;
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Stronger gentle center-snap while browsing inside the Work deck (never traps leaving the section)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let settleTimer: number | undefined;
    let isPointerActive = false;
    let suppressUntil = 0;

    const handlePointerDown = () => {
      isPointerActive = true;
      if (settleTimer !== undefined) {
        window.clearTimeout(settleTimer);
      }
    };

    const handlePointerUp = () => {
      isPointerActive = false;
      scheduleSettle();
    };

    const handleDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a[href^="#"], a[href^="/"], aside[aria-label="Section navigation"]')) {
        suppressUntil = Date.now() + 950;
      }
    };

    const settleToCenter = () => {
      if (isPointerActive || Date.now() < suppressUntil || !listRef.current) return;

      const cards = Array.from(listRef.current.children) as HTMLElement[];
      if (!cards.length) return;

      const viewportCenter = window.innerHeight * 0.5;
      const firstRect = cards[0].getBoundingClientRect();
      const lastRect = cards[cards.length - 1].getBoundingClientRect();
      const firstCenter = firstRect.top + firstRect.height * 0.5;
      const lastCenter = lastRect.top + lastRect.height * 0.5;

      // Only engage once the deck has reached center and release cleanly past the last card
      if (firstCenter > viewportCenter + 40 || lastCenter < viewportCenter - 40) {
        return;
      }

      let bestCard: HTMLElement | null = null;
      let bestAbsDist = Infinity;
      let bestHeight = 0;

      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height * 0.5;
        const absDist = Math.abs(cardCenter - viewportCenter);
        if (absDist < bestAbsDist) {
          bestAbsDist = absDist;
          bestCard = card;
          bestHeight = rect.height;
        }
      }

      const snapRadius = Math.max(window.innerHeight * 0.42, bestHeight * 0.95);
      if (bestCard && bestAbsDist > 10 && bestAbsDist < snapRadius) {
        suppressUntil = Date.now() + 650;
        bestCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };

    function scheduleSettle() {
      if (settleTimer !== undefined) {
        window.clearTimeout(settleTimer);
      }
      settleTimer = window.setTimeout(settleToCenter, 130);
    }

    const handleScroll = () => {
      if (!isPointerActive && Date.now() >= suppressUntil) {
        scheduleSettle();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });
    document.addEventListener("click", handleDocClick, true);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      document.removeEventListener("click", handleDocClick, true);
      if (settleTimer !== undefined) {
        window.clearTimeout(settleTimer);
      }
    };
  }, []);

  const openShowcase = (item: WorkItem, slideIdx: number = 0) => {
    setShowcaseItem(item);
    setActiveSlideIndex(slideIdx);
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative pt-16 sm:pt-24 md:pt-28 lg:pt-32 pb-14 sm:pb-20 md:pb-28 lg:pb-32"
    >
      {/* 1. Hairline Horizon Seam: Delicate, clean gradient rule */}
      <div
        className="absolute top-0 left-0 right-0 w-full h-[1px] pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(232, 150, 60, 0.08) 20%, rgba(242, 233, 220, 0.18) 50%, rgba(232, 150, 60, 0.08) 80%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* 2. Very subtle ambient dawn: strictly below the seam (above stays sharp dark), feathers naturally to 0% with no cut */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-32 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 100% at 50% 0%, rgba(232, 150, 60, 0.07) 0%, rgba(232, 150, 60, 0.018) 45%, transparent 80%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full">
        {/* Grounded section header with anchored architectural watermark */}
        <div
          ref={headerRef}
          className="relative mb-10 sm:mb-16 md:mb-20 will-change-transform"
          style={{ transformOrigin: "left center" }}
        >
          {/* Monumental Watermark: "PROJECTS" — Left-aligned flush with header text */}
          <div
            ref={watermarkRef}
            className="absolute left-0 -top-4 sm:-top-8 md:-top-14 pointer-events-none select-none -z-10 text-left will-change-transform overflow-visible"
            style={{
              opacity: 0.11,
              transform: "translate3d(0, 0, 0) scale(1)",
              transformOrigin: "left center",
              maskImage: "linear-gradient(to bottom, black 45%, transparent 95%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent 95%)",
            }}
            aria-hidden="true"
          >
            <span className="font-display font-black uppercase text-[clamp(3.8rem,18.5vw,9.5rem)] leading-none tracking-[-0.03em] inline-block text-[#171717] select-none whitespace-nowrap">
              PROJECTS
            </span>
          </div>

          {/* Reframed header text: sits with crystal clarity in front */}
          <div className="reveal-on-scroll relative z-10 pt-1.5 sm:pt-4">
            <h2 className="text-2xl min-[360px]:text-3xl sm:text-5xl font-display font-bold text-[#171717] tracking-tight">
              Work worth<br /><span className="text-[#D92D27]">opening up.</span>
            </h2>
            <p className="text-[#66645D] text-xs min-[380px]:text-sm sm:text-base mt-2.5 sm:mt-3 max-w-lg leading-relaxed">
              Systems, web interfaces, and network infrastructure.
            </p>
          </div>
        </div>

        {/* Proportionally scaled (~86%) vertical curved wheel card list */}
        <div
          ref={listRef}
          className="mx-auto flex w-[90%] sm:w-[86%] flex-col gap-5 sm:gap-6 md:gap-7 relative pt-3 sm:pt-5 pb-4 sm:pb-8"
        >
          {workData.map((item: WorkItem, index) => (
            <ProjectCard
              key={item.id}
              item={item}
              index={index}
              handleMouseMove={handleMouseMove}
              onOpenShowcase={(slideIdx) => openShowcase(item, slideIdx ?? 0)}
              onOpenToast={(msg) => setToast(msg)}
            />
          ))}
        </div>
      </div>

      {/* Floating Status / Archival Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-[#D92D27]/30 bg-[#E9E6DD]/95 backdrop-blur-md px-4 py-3 text-xs font-mono text-[#171717] shadow-[0_10px_30px_rgba(0,0,0,0.5)] animate-fade-in"
        >
          <span className="h-2 w-2 rounded-full bg-[#D92D27] animate-pulse" />
          <span>{toast}</span>
          <button
            onClick={() => setToast(null)}
            className="ml-2 text-[#66645D] hover:text-[#171717] p-0.5 transition-colors cursor-pointer"
            aria-label="Dismiss notification"
          >
            ✕
          </button>
        </div>
      )}

      {/* Full-Feature Silky Design Showcase Modal */}
      {showcaseItem && (
        <DesignShowcaseModal
          item={showcaseItem}
          initialIndex={activeSlideIndex}
          onClose={() => setShowcaseItem(null)}
        />
      )}
    </section>
  );
}
