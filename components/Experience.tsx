"use client";

import React, { useState, useRef } from "react";
import { experienceData } from "@/data/experience";
import { IconArrowUpRight } from "./Icons";
import { useSectionScale } from "@/hooks/useSectionScale";

export default function Experience() {
  const [openId, setOpenId] = useState<string | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useSectionScale({ watermarkRef });

  const handleToggle = (id: string) => {
    if (openId === id) {
      setOpenId(null);
      return;
    }

    const currentIndex = experienceData.findIndex((it) => it.id === openId);
    const targetIndex = experienceData.findIndex((it) => it.id === id);

    // If an open card is strictly ABOVE the clicked card, its collapse will shift the clicked card up in document flow.
    // We compute the exact space it will vacate so we don't double-count the upward displacement.
    let heightAboveToCollapse = 0;
    if (currentIndex !== -1 && currentIndex < targetIndex && openId) {
      const closingGrid = document.getElementById(`exp-grid-${openId}`);
      const closingGridHeight = closingGrid ? closingGrid.offsetHeight : 0;

      const teaserInner = document.getElementById(`exp-teaser-inner-${openId}`);
      const fullTeaserHeight = teaserInner ? teaserInner.scrollHeight + 12 : 36;
      const teaserContainer = document.getElementById(`exp-teaser-${openId}`);
      const currentTeaserHeight = teaserContainer ? teaserContainer.offsetHeight : 0;
      const teaserGrowth = Math.max(0, fullTeaserHeight - currentTeaserHeight);

      heightAboveToCollapse = Math.max(0, closingGridHeight - teaserGrowth);
    }

    const targetCard = document.getElementById(`exp-${id}`);
    if (targetCard) {
      const currentScrollY = window.scrollY;
      const currentCardDocY = currentScrollY + targetCard.getBoundingClientRect().top;
      const finalCardDocY = currentCardDocY - heightAboveToCollapse;

      // Target position: ~130px from top of viewport (~65px breathing room beneath the ~65px fixed navbar)
      const desiredTop = 130;
      const targetScrollY = Math.max(0, finalCardDocY - desiredTop);

      // Only scroll if card isn't already comfortably close to the desired position
      if (Math.abs(currentScrollY - targetScrollY) > 15) {
        window.scrollTo({
          top: targetScrollY,
          behavior: "smooth",
        });
      }
    }

    setOpenId(id);
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-16 sm:py-20 md:py-28 lg:py-32 will-change-transform"
    >
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 items-start">
        <div className="relative reveal-on-scroll lg:sticky lg:top-38 lg:self-start">
          {/* Monumental Watermark: "EXPERIENCE" — Left-aligned flush with header text */}
          <div
            ref={watermarkRef}
            className="absolute left-0 -top-4 sm:-top-8 md:-top-14 pointer-events-none select-none -z-10 text-left will-change-transform overflow-visible"
            style={{
              opacity: 0.095,
              transform: "translate3d(0, 0, 0) scale(1)",
              transformOrigin: "left center",
              maskImage: "linear-gradient(to bottom, black 45%, transparent 95%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent 95%)",
            }}
            aria-hidden="true"
          >
            <span className="font-display font-black uppercase text-[clamp(3.0rem,13.5vw,7.8rem)] leading-none tracking-[-0.03em] inline-block text-ink select-none whitespace-nowrap">
              EXPERIENCE
            </span>
          </div>

          <div className="relative z-10 pt-1.5 sm:pt-4">
            <h2 className="font-display text-3xl min-[360px]:text-4xl sm:text-5xl font-bold tracking-tight text-ink">
              Experience,<br /><span className="text-system">distilled.</span>
            </h2>
            <p className="mt-4 sm:mt-5 max-w-xs text-xs min-[380px]:text-sm leading-relaxed text-muted">
              My professional journey working in teams and institutions, coupled with my impact.
            </p>
          </div>
        </div>

        <div className="reveal-on-scroll reveal-delay-200 space-y-3">
          {experienceData.map((item, index) => {
            const isOpen = openId === item.id;
            const shortSummary = item.summary.split(". ")[0] + ".";
            return (
              <article
                key={item.id}
                id={`exp-${item.id}`}
                className={`scroll-mt-28 overflow-hidden rounded-2xl border transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen
                  ? "border-ink/20 bg-surface-strong/75"
                  : "border-ink/[0.08] bg-surface/40 hover:border-ink/16 hover:bg-surface-strong/50"
                  }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(item.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-start gap-3 min-[380px]:gap-4 p-4 min-[380px]:p-5 sm:p-6 text-left cursor-pointer focus:outline-none"
                >
                  <span className="mt-0.5 font-mono text-[11px] text-signal transition-transform duration-300 group-hover:scale-110">
                    0{index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <span className="font-display text-lg min-[380px]:text-xl font-semibold tracking-tight text-ink sm:text-2xl transition-colors duration-300 group-hover:text-ink">
                        {item.company}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {item.dateRange}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs min-[380px]:text-sm text-signal">
                      {item.title}
                    </span>
                    <div
                      id={`exp-teaser-${item.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen
                          ? "grid-rows-[0fr] opacity-0 pointer-events-none"
                          : "grid-rows-[1fr] opacity-100 mt-2.5 sm:mt-3"
                        }`}
                    >
                      <span
                        id={`exp-teaser-inner-${item.id}`}
                        className="overflow-hidden block max-w-xl text-xs leading-relaxed text-muted"
                      >
                        {shortSummary}
                      </span>
                    </div>
                  </span>
                  <span
                    className={`mt-1 flex h-7 w-7 shrink-0 items-center text-sm justify-center rounded-full border border-ink/10 text-muted transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isOpen
                      ? "rotate-45 bg-signal text-[#121110] border-transparent scale-105"
                      : "group-hover:border-signal/50 group-hover:text-ink"
                      }`}
                  >
                    +
                  </span>
                </button>

                {/* 60fps Zero-Jump Animated Accordion */}
                <div
                  id={`exp-grid-${item.id}`}
                  className="accordion-grid"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div id={`exp-inner-${item.id}`} className="accordion-inner">
                    <div className="border-t border-ink/8 px-4 pb-5 pt-4 min-[380px]:px-5 min-[380px]:pb-6 sm:px-6">
                      <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-muted">
                        {item.summary}
                      </p>
                      {item.highlights && item.highlights.length > 0 && (
                        <div className="mt-5 grid gap-2 sm:grid-cols-3">
                          {item.highlights.map((highlight) => (
                            <div
                              key={highlight}
                              className="group/item rounded-xl bg-ink/[0.045] p-3 text-xs leading-relaxed text-ink/85 transition-all duration-300 hover:bg-ink/[0.08] hover:-translate-y-0.5"
                            >
                              <span className="mr-1 text-signal inline-block transition-transform duration-300 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5">
                                *
                              </span>
                              {highlight}
                            </div>
                          ))}
                        </div>
                      )}
                      {item.subItems && (
                        <div className="mt-5 space-y-2">
                          {item.subItems.map((sub) => (
                            <a
                              key={sub.title}
                              href={sub.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-center justify-between gap-4 rounded-xl border border-ink/[0.08] bg-paper/45 px-4 py-3 transition-all duration-300 hover:border-system/45 hover:bg-paper/75 hover:-translate-y-0.5"
                            >
                              <span>
                                <span className="block text-sm font-medium text-ink transition-colors group-hover:text-system">
                                  {sub.title}
                                </span>
                                <span className="mt-0.5 block text-xs text-muted">
                                  {sub.description}
                                </span>
                              </span>
                              <IconArrowUpRight className="h-4 w-4 shrink-0 text-system transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                          ))}
                        </div>
                      )}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags?.map((tag) => (
                          <span
                            key={tag}
                            className="soft-chip px-2.5 py-1 text-[10px] font-mono text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
