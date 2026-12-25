"use client";

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { WorkItem, ShowcaseSlide } from "@/data/work";
import { IconArrowUpRight } from "../Icons";
import { SiInstagram } from "react-icons/si";

interface DesignShowcaseModalProps {
  item: WorkItem;
  initialIndex?: number;
  onClose: () => void;
}

const formatIdx = (n: number) => (n < 10 ? `0${n}` : `${n}`);

export default function DesignShowcaseModal({
  item,
  initialIndex = 0,
  onClose,
}: DesignShowcaseModalProps) {
  const slides: ShowcaseSlide[] =
    item.showcaseItems && item.showcaseItems.length > 0
      ? item.showcaseItems
      : [
        {
          title: item.title,
          category: "Design Deliverable",
          description: item.description,
          image: item.image,
          tags: item.tags,
        },
      ];

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [activeIndex, setActiveIndex] = useState(
    Math.min(Math.max(0, initialIndex), slides.length - 1)
  );
  const [isZoomed, setIsZoomed] = useState(false);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const activeSlide = slides[activeIndex] || slides[0];
  const canGoPrev = activeIndex > 0;
  const canGoNext = activeIndex < slides.length - 1;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0 && canGoNext) {
        handleNext();
      } else if (deltaX > 0 && canGoPrev) {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  // Mount & modal-open lifecycle for body & navbar coordination
  useEffect(() => {
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";

    return () => {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "unset";
    };
  }, []);

  // Horizontal mouse-wheel scrolling for the filmstrip
  // useEffect(() => {
  //   const el = thumbnailsRef.current;
  //   if (!el) return;
  //   const onWheel = (e: WheelEvent) => {
  //     if (e.deltaY !== 0) {
  //       e.preventDefault();
  //       el.scrollLeft += e.deltaY;
  //     }
  //   };
  //   el.addEventListener("wheel", onWheel, { passive: false });
  //   return () => el.removeEventListener("wheel", onWheel);
  // }, [slides.length]);

  const scrollThumbnailIntoView = useCallback((idx: number) => {
    if (!thumbnailsRef.current) return;
    const thumbButtons = thumbnailsRef.current.querySelectorAll("button");
    if (thumbButtons[idx]) {
      thumbButtons[idx].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, []);

  const handlePrev = useCallback(() => {
    if (canGoPrev) {
      const nextIdx = activeIndex - 1;
      setActiveIndex(nextIdx);
      scrollThumbnailIntoView(nextIdx);
    }
  }, [canGoPrev, activeIndex, scrollThumbnailIntoView]);

  const handleNext = useCallback(() => {
    if (canGoNext) {
      const nextIdx = activeIndex + 1;
      setActiveIndex(nextIdx);
      scrollThumbnailIntoView(nextIdx);
    }
  }, [canGoNext, activeIndex, scrollThumbnailIntoView]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isZoomed, handlePrev, handleNext, onClose]);

  if (!mounted) return null;

  return createPortal(
    <>
      <div
        role="dialog"
        aria-modal="true"
        onClick={onClose}
        className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 md:p-6 animate-fade-in"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl max-h-[92vh] my-auto flex flex-col rounded-2xl sm:rounded-3xl border border-ink/15 bg-surface/95 overflow-hidden"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between border-b border-ink/[0.08] px-5 py-4 sm:px-6">
            <div>
              <h3 className="font-display font-semibold text-lg sm:text-xl text-ink">
                {item.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-xs font-sans font-medium text-ink/80">
                {formatIdx(activeIndex + 1)} / {formatIdx(slides.length)}
              </span>

              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                title="Expand Artwork"
                className="h-8 w-8 rounded-full border border-ink/15 bg-ink/[0.05] text-muted hover:text-ink hover:border-ink/40 hover:bg-ink/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Enlarge artwork view"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close design showcase"
                className="h-8 w-8 rounded-full border border-ink/15 bg-ink/[0.05] text-muted hover:text-signal hover:bg-ink/10 hover:font-bold hover:border-signal flex items-center justify-center transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-5 no-scrollbar">
            {/* Artwork Stage */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative aspect-[4/3] sm:aspect-[16/10] md:h-[46vh] max-h-[500px] w-full rounded-2xl overflow-hidden bg-surface-mid border border-ink/10 flex items-center justify-center group/viewer select-none"
            >
              {/* Dynamic ambient color glow from flyer itself */}
              <Image
                src={activeSlide.image}
                alt=""
                fill
                aria-hidden="true"
                sizes="80px"
                className="object-cover blur-3xl opacity-35 scale-125 pointer-events-none select-none transition-all duration-700 ease-out"
              />

              {/* Crisp Artwork with Zoom Click */}
              <div
                onClick={() => setIsZoomed(true)}
                className="relative h-full w-full flex items-center justify-center cursor-zoom-in z-[2] p-2.5 sm:p-3.5"
              >
                <Image
                  key={activeSlide.image}
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 900px"
                  className="object-contain transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.01]"
                  priority
                />
              </div>

              {/* Slide Counter on stage for mobile */}
              <span className="sm:hidden absolute bottom-3 right-3 z-10 rounded-full bg-paper/85 px-2.5 py-1 text-[11px] font-mono text-ink border border-ink/15">
                {formatIdx(activeIndex + 1)} / {formatIdx(slides.length)}
              </span>

              {/* Floating Previous Arrow */}
              {slides.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  disabled={!canGoPrev}
                  aria-label="Previous artwork"
                  className={`absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-all duration-200 ${canGoPrev
                    ? "bg-paper/85 text-ink hover:text-signal border-ink/15 hover:border-signal/50 hover:scale-105 active:scale-95 cursor-pointer"
                    : "bg-paper/30 text-ink/20 border-ink/5 cursor-not-allowed opacity-30"
                    }`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}

              {/* Floating Next Arrow */}
              {slides.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  disabled={!canGoNext}
                  aria-label="Next artwork"
                  className={`absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-all duration-200 ${canGoNext
                    ? "bg-paper/85 text-ink hover:text-signal border-ink/15 hover:border-signal/50 hover:scale-105 active:scale-95 cursor-pointer"
                    : "bg-paper/30 text-ink/20 border-ink/5 cursor-not-allowed opacity-30"
                    }`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>

            {/* Silky Filmstrip Thumbnail Catalog */}
            {slides.length > 1 && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-muted/60 px-1">
                  <div className="flex items-center gap-2"></div>
                  <div className="flex items-center gap-1"></div>
                </div>

                <div
                  ref={thumbnailsRef}
                  className="flex items-center gap-2.5 sm:gap-2.5 overflow-x-auto px-2 py-2.5 scroll-px-2 scroll-smooth"
                >
                  {slides.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.title + idx}
                        type="button"
                        onClick={() => {
                          setActiveIndex(idx);
                          scrollThumbnailIntoView(idx);
                        }}
                        className={`group/thumb relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border transition-all duration-200 cursor-pointer ${isActive
                          ? "border-signal ring-2 ring-signal/40 scale-[1.03]"
                          : "border-ink/15 hover:border-ink/40 opacity-60 hover:opacity-100"
                          }`}
                      >
                        <Image
                          src={slide.image}
                          alt={slide.title}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                        <div
                          className={`absolute inset-0 transition-opacity ${isActive
                            ? "bg-transparent"
                            : "bg-black/40 group-hover/thumb:bg-transparent"
                            }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Narrative & Contribution Breakdown */}
            <div className="rounded-2xl border border-ink/[0.08] bg-ink/[0.02] p-4 sm:p-5 space-y-3">
              <div>
                <h4 className="font-display font-semibold text-base sm:text-lg text-ink">
                  {activeSlide.title}
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {activeSlide.description}
              </p>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="flex items-center justify-between border-t border-ink/[0.08] px-5 py-3.5 sm:px-6 bg-paper">
            {item.links?.secondary ? (
              <a
                href={item.links.secondary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/ext inline-flex items-center gap-2 text-xs font-mono text-ink hover:text-signal transition-colors"
              >
                {item.links.secondary.type === "instagram" ? (
                  <>
                    <SiInstagram className="w-3.5 h-3.5 text-[#E1306C]" />
                    <span className="hidden sm:inline">Visit {item.title} on Instagram</span>
                    <span className="sm:hidden">Instagram</span>
                  </>
                ) : (
                  <>
                    <span className="hidden sm:inline">Visit {item.links.secondary.label}</span>
                    <span className="sm:hidden">{item.links.secondary.label}</span>
                  </>
                )}
                <IconArrowUpRight className="h-3.5 w-3.5 text-signal transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5" />
              </a>
            ) : (
              <span className="text-xs font-mono text-muted/60">
                Production Design Archive
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Zoomed Lightbox Overlay */}
      {isZoomed && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 animate-fade-in cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full max-w-6xl flex items-center justify-center"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={activeSlide.image}
                alt={activeSlide.title}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            {/* Floating Top Controls */}
            <div className="absolute top-4 sm:top-7 left-4 sm:left-7 right-4 sm:right-7 flex items-center justify-between z-30 pointer-events-none gap-3">
              <div className="rounded-full bg-white/50 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-xs font-sans text-[#171717] pointer-events-auto shadow-xl max-w-[calc(100%-3.5rem)] truncate">
                <span className="truncate">{activeSlide.title}</span>{" "}
                <span className="text-[#D92D27] shrink-0 font-semibold">
                  ({formatIdx(activeIndex + 1)}/{formatIdx(slides.length)})
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 rounded-full bg-black/80 hover:bg-black border border-white/25 hover:border-[#D92D27] text-white hover:text-[#D92D27] hover:font-bold flex items-center justify-center text-sm sm:text-base transition-all cursor-pointer shadow-2xl pointer-events-auto hover:scale-105 active:scale-95"
                aria-label="Close zoomed view"
              >
                ✕
              </button>
            </div>

            {/* Floating Arrows in Zoomed View */}
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  disabled={!canGoPrev}
                  className={`absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-black/70 border border-white/15 text-white flex items-center justify-center transition-all ${canGoPrev
                    ? "hover:border-[#D92D27] hover:text-[#D92D27] cursor-pointer hover:scale-105"
                    : "opacity-25 cursor-not-allowed"
                    }`}
                  aria-label="Previous image"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  disabled={!canGoNext}
                  className={`absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-black/70 border border-white/15 text-white flex items-center justify-center transition-all ${canGoNext
                    ? "hover:border-[#D92D27] hover:text-[#D92D27] cursor-pointer hover:scale-105"
                    : "opacity-25 cursor-not-allowed"
                    }`}
                  aria-label="Next image"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>,
    document.body
  );
}
