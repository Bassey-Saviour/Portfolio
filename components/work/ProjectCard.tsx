"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { WorkItem, WorkLink } from "@/data/work";
import { IconArrowUpRight, IconGithub } from "../Icons";
import { SiFigma, SiInstagram } from "react-icons/si";



function ActionLink({
  link,
  item,
  isPrimary,
  onOpenToast,
  onOpenShowcase,
}: {
  link: WorkLink;
  item: WorkItem;
  isPrimary: boolean;
  onOpenToast: (msg: string) => void;
  onOpenShowcase: (item: WorkItem, slideIndex?: number) => void;
}) {
  const isPending = link.status === "pending";
  const hasNoUrl = !link.url || link.url === "#";
  const isGallery = link.type === "gallery";

  // Icon selector based on link type
  const renderIcon = () => {
    switch (link.type) {
      case "github":
        return (
          <IconGithub className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:scale-110" />
        );
      case "figma":
        return (
          <SiFigma className="w-3 h-3 text-[#F24E1E] transition-transform duration-200 group-hover/link:scale-110" />
        );
      case "instagram":
        return (
          <SiInstagram className="w-3.5 h-3.5 text-[#E1306C] transition-transform duration-200 group-hover/link:scale-110" />
        );
      case "download":
        return (
          <svg
            className="w-3.5 h-3.5 text-[#D92D27] transition-transform duration-200 group-hover/link:translate-y-0.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        );
      case "gallery":
        return (
          <svg
            className="w-3.5 h-3.5 text-[#D92D27] transition-transform duration-200 group-hover/link:scale-110"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        );
      case "live":
      default:
        return (
          <IconArrowUpRight className="h-3.5 w-3.5 text-[#D92D27] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        );
    }
  };

  // Gallery button handler
  if (isGallery) {
    return (
      <button
        type="button"
        onClick={() => onOpenShowcase(item, 0)}
        className={`group/link inline-flex items-center gap-1.5 py-1 min-h-[36px] text-xs font-mono transition-colors duration-200 cursor-pointer ${
          isPrimary
            ? "text-[#66645D] hover:text-[#D92D27]"
            : "text-[#171717] hover:text-[#D92D27]"
        }`}
      >
        {renderIcon()}
        <span>{link.label}</span>
      </button>
    );
  }

  // Placeholder / Pending link handler
  if (hasNoUrl || isPending) {
    return (
      <button
        type="button"
        onClick={() =>
          onOpenToast(
            link.pendingToast ||
            `${item.title} — ${link.label}: Available on request / archiving`
          )
        }
        className={`group/link inline-flex items-center gap-1.5 py-1 min-h-[36px] text-xs font-mono transition-colors duration-200 cursor-pointer ${
          isPrimary
            ? "text-[#66645D] hover:text-[#D92D27]"
            : "text-[#171717] hover:text-[#D92D27]"
        }`}
      >
        {isPrimary && renderIcon()}
        <span>{link.label}</span>
        {!isPrimary && renderIcon()}
        {isPending && (
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/[0.05] text-[#66645D]/60">
            Soon
          </span>
        )}
      </button>
    );
  }

  // Active external link
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/link inline-flex items-center gap-1.5 py-1 min-h-[36px] text-xs font-mono transition-colors duration-200 ${
        isPrimary
          ? "text-[#66645D] hover:text-[#D92D27]"
          : "text-[#171717] hover:text-[#D92D27]"
      }`}
    >
      {isPrimary && renderIcon()}
      <span>{link.label}</span>
      {!isPrimary && renderIcon()}
    </a>
  );
}

interface ProjectCardProps {
  item: WorkItem;
  index: number;
  handleMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
  onOpenShowcase: (slideIndex?: number) => void;
  onOpenToast: (msg: string) => void;
}

export default function ProjectCard({
  item,
  index,
  handleMouseMove,
  onOpenShowcase,
  onOpenToast,
}: ProjectCardProps) {
  const isPending = Boolean(item.isPending || item.links?.primary?.status === "pending");
  const hasShowcase = Boolean(item.showcaseItems && item.showcaseItems.length > 0);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLElement | null>(null);
  const isCenteredRef = useRef(false);

  // Front-facing vertical drum curve driven by each card's distance from viewport center
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (innerRef.current) {
        innerRef.current.style.transform = "none";
        innerRef.current.style.opacity = "1";
      }
      isCenteredRef.current = true;
      return;
    }

    let rafId = 0;

    const updateCurve = () => {
      rafId = 0;
      if (!cardRef.current || !innerRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const isMobile = window.innerWidth < 640;

      const viewportCenter = windowHeight * 0.5;
      const cardCenter = rect.top + rect.height * 0.5;
      const distance = cardCenter - viewportCenter;
      const range = Math.max(
        windowHeight * (isMobile ? 0.44 : 0.42),
        rect.height * 1.15
      );

      // Normalized offset from center: negative = above center, positive = below center
      const t = Math.max(-1.25, Math.min(1.25, distance / range));
      const absT = Math.min(Math.abs(t), 1);

      // Front-facing cylinder curve: center sits at 1.00/1.00 flat, top/bottom shrink, fade, and tilt subtly
      const scale = 1 - Math.pow(absT, 1.3) * (isMobile ? 0.14 : 0.20);
      const opacity = 1 - Math.pow(absT, 1.15) * (isMobile ? 0.58 : 0.68);
      const rotateX = -Math.sign(t) * Math.pow(absT, 1.15) * (isMobile ? 4 : 6);
      const translateY = -t * Math.pow(absT, 1.15) * (isMobile ? 6 : 12);

      isCenteredRef.current = Math.abs(t) < 0.28;
      innerRef.current.style.transform = `perspective(1800px) translate3d(0, ${translateY.toFixed(1)}px, 0) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      innerRef.current.style.opacity = opacity.toFixed(3);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateCurve);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    updateCurve();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [index]);

  const handleCardClick = (e: React.MouseEvent<HTMLElement>) => {
    // Clicking an off-center card's surface smoothly brings it into center focus
    if (isCenteredRef.current) return;
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div
      ref={cardRef}
      className="relative w-full snap-center"
    >
      <article
        ref={innerRef}
        onMouseMove={handleMouseMove}
        onClick={handleCardClick}
        style={{
          transformOrigin: "center center",
          willChange: "transform, opacity",
        }}
        className="spotlight-card group relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#171717]/[0.07] bg-[#E9E6DD] hover:bg-[#E4E1D8] backdrop-blur-md p-3.5 min-[380px]:p-4 sm:p-6 lg:p-7 shadow-[0_-12px_44px_rgba(0,0,0,0.55)] hover:shadow-[0_-16px_52px_rgba(0,0,0,0.7)] transition-colors duration-300 ease-out"
      >
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] lg:grid-cols-[0.9fr_1.1fr] gap-3.5 sm:gap-5 lg:gap-7 items-center">
          {/* Left Column: Text & Meta */}
          <div className="order-2 md:order-1 flex flex-col justify-between h-full min-h-[120px] sm:min-h-[172px]">
            <div>
              {/* Project Index & Role */}
              <div className="flex items-center gap-2 sm:gap-2.5">
                <span className="font-mono text-xs sm:text-[13px] text-[#D92D27]/90 font-medium">
                  0{index + 1}
                </span>
                {/* <span className="w-1 h-1 rounded-full bg-[#66645D]/30" /> */}
                <span className="text-[9.5px] min-[360px]:text-[10px] font-mono uppercase tracking-widest text-[#66645D]/75">
                  {item.roleTag}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display font-bold text-lg min-[380px]:text-xl sm:text-[1.7rem] text-[#171717] group-hover:text-[#D92D27] transition-colors duration-300 tracking-tight mt-1.5 sm:mt-2.5">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-[13px] text-[#66645D] leading-relaxed mt-1.5 sm:mt-2 max-w-md transition-colors duration-300 group-hover:text-[#3F3E39]">
                {item.description}
              </p>
            </div>

            {/* Bottom Meta & Links */}
            <div className="pt-3.5 sm:pt-5 flex flex-col gap-2.5 sm:gap-3.5">
              {/* Minimal Tags */}
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="soft-chip px-2 sm:px-2.5 py-0.5 text-[9.5px] sm:text-[10px] font-mono text-[#66645D]/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              {item.links && (
                <div className="flex items-center gap-3.5 sm:gap-4 pt-2.5 sm:pt-3 border-t border-[#171717]/[0.06]">
                  <ActionLink
                    link={item.links.primary}
                    item={item}
                    isPrimary={true}
                    onOpenToast={onOpenToast}
                    onOpenShowcase={() => onOpenShowcase(0)}
                  />
                  <ActionLink
                    link={item.links.secondary}
                    item={item}
                    isPrimary={false}
                    onOpenToast={onOpenToast}
                    onOpenShowcase={() => onOpenShowcase(0)}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Media Frame */}
          <div
            onClick={() => {
              if (hasShowcase) onOpenShowcase(0);
            }}
            className={`order-1 md:order-2 relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#DFDBD1] border border-[#171717]/10 ${
              hasShowcase ? "cursor-pointer" : ""
            }`}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 650px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />

            {/* Gallery Stack SVG Indicator (clean floating icon directly on media) */}
            {hasShowcase && !isPending && (
              <div
                className="absolute right-3.5 top-3.5 sm:right-4 sm:top-4 z-10 pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] text-[#171717]/80 group-hover:text-[#171717] group-hover:scale-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
                title={`Open gallery (${item.showcaseItems?.length} items)`}
                aria-label={`Open gallery with ${item.showcaseItems?.length} items`}
              >
                <svg
                  className="w-5 h-5 transition-transform duration-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Back card (fans slightly on hover) */}
                  <rect
                    x="6"
                    y="2.5"
                    width="15"
                    height="15"
                    rx="3"
                    strokeWidth="1.8"
                    className="fill-black/40 stroke-current opacity-70 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  {/* Front card */}
                  <rect
                    x="2.5"
                    y="6"
                    width="15"
                    height="15"
                    rx="3"
                    strokeWidth="1.8"
                    className="fill-black/35 stroke-current transition-colors duration-300"
                  />
                  {/* Minimalist mountain & sun artwork cue */}
                  <circle cx="7" cy="10.5" r="1.1" fill="currentColor" stroke="none" />
                  <path
                    d="M3.5 17.5l4-4 3 3 2.5-2.5 3.5 3.5"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
