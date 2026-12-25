"use client";

import React, { useEffect, useRef } from "react";
import { IconDownload } from "./Icons";

const principles = [
  "Abstractions into reality",
  "Collect skills relentlessly",
  "Particular about invisible details",
];

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);

  // Scroll-driven entrance wipe & scale, plus exit scale-down:
  // 1. Entrance Zone: Triggers visibly when rect.top is between 72% and 12% of the viewport.
  //    Sweeps across with an angled (118deg) soft gradient feather mask while scaling up from 0.90 to 1.00.
  // 2. Reading Zone: Active zone where transform and mask are completely 'none' for native sticky scroll.
  // 3. Exit Zone: As rect.bottom scrolls past 80% towards 8% of the viewport, scales down from 1.00 to 0.86.
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            const startEntryY = windowHeight * 0.72;
            const endEntryY = windowHeight * 0.12;
            const startExitY = windowHeight * 0.80;
            const endExitY = windowHeight * 0.08;

            if (rect.top >= startEntryY) {
              // Above entrance threshold (user is high up in Hero)
              sectionRef.current.style.transform = "scale(0.75) translate3d(0, 42px, 0)";
              sectionRef.current.style.opacity = "0";
              const maskValue = "linear-gradient(118deg, #171717 -45%, transparent -10%)";
              sectionRef.current.style.maskImage = maskValue;
              sectionRef.current.style.setProperty("-webkit-mask-image", maskValue);
              sectionRef.current.style.clipPath = "none";
            } else if (rect.top > endEntryY) {
              // Active Entrance Wipe & Scale-up
              const entryProgress = Math.min(
                Math.max((startEntryY - rect.top) / (startEntryY - endEntryY), 0),
                1
              );
              const eased = Math.pow(entryProgress, 1.2);
              const scale = 0.75 + eased * 0.25; // 0.75 -> 1.00
              const translateY = (1 - eased) * 42;

              // Angled 118deg luxury wipe with 35% feathered band
              const blackStop = -45 + eased * 155;
              const clearStop = blackStop + 35;
              const maskValue = `linear-gradient(118deg, #171717 ${blackStop}%, transparent ${clearStop}%)`;
              const opacity = Math.min(0.15 + eased * 0.85, 1);

              sectionRef.current.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${translateY.toFixed(1)}px, 0)`;
              sectionRef.current.style.opacity = `${opacity}`;
              sectionRef.current.style.maskImage = maskValue;
              sectionRef.current.style.setProperty("-webkit-mask-image", maskValue);
              sectionRef.current.style.clipPath = "none";
            } else if (rect.top < 50 && rect.bottom < startExitY) {
              // Active Exit Scale-down & Drift towards next section
              const exitProgress = Math.min(
                Math.max((startExitY - rect.bottom) / (startExitY - endExitY), 0),
                1
              );
              // Smoothly scale down from 1.00 to 0.72 and drift upward
              const exitScale = 1.00 - exitProgress * 0.28;
              const exitTranslateY = -exitProgress * 44;
              const exitOpacity = Math.max(1.00 - exitProgress * 0.85, 0.15);

              sectionRef.current.style.transform = `scale(${exitScale.toFixed(4)}) translate3d(0, ${exitTranslateY.toFixed(1)}px, 0)`;
              sectionRef.current.style.opacity = `${exitOpacity.toFixed(3)}`;
              sectionRef.current.style.maskImage = "none";
              sectionRef.current.style.setProperty("-webkit-mask-image", "none");
              sectionRef.current.style.clipPath = "none";
            } else {
              // Active Reading Zone: transform and mask are completely cleared for 100% native sticky scroll
              sectionRef.current.style.transform = "none";
              sectionRef.current.style.opacity = "1";
              sectionRef.current.style.maskImage = "none";
              sectionRef.current.style.setProperty("-webkit-mask-image", "none");
              sectionRef.current.style.clipPath = "none";
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-14 sm:py-20 md:py-28 lg:py-32 will-change-transform origin-top transition-opacity"
    >
      <div className="grid gap-8 sm:gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 items-start">
        {/* Sticky Operating Principles Rail */}
        <div className="lg:sticky lg:top-28 lg:self-start flex flex-col gap-5 sm:gap-6">
          <div className="reveal-on-scroll">
            <span className="section-kicker">About Me</span>
            <h2 className="mt-2.5 sm:mt-3 font-display text-2xl min-[360px]:text-3xl font-bold tracking-tight text-[#171717] sm:text-5xl">
              Meet
              <br />
              <span className="text-[#D92D27]">Saviour.</span>
            </h2>
          </div>

          {/* Grounded Operating Principles on the Sticky Rail */}
          <div className="reveal-on-scroll pt-5 sm:pt-6 border-t border-[#171717]/10">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D92D27]">
              Operating principles
            </p>
            <div className="mt-3.5 sm:mt-4 space-y-2 sm:space-y-2.5">
              {principles.map((principle, index) => (
                <div
                  key={principle}
                  className="group/principle flex items-center gap-3 py-0.5 sm:py-1 transition-colors duration-200"
                >
                  <span className="font-mono text-xs text-[#D92D27]/70">
                    0{index + 1}
                  </span>
                  <span className="font-display text-xs min-[360px]:text-sm sm:text-base font-medium text-[#171717] transition-colors duration-200 group-hover/principle:text-[#D92D27]">
                    {principle}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          {/* Natural, grounded lead without designer title */}
          <p className="reveal-on-scroll font-display text-[clamp(1.25rem,2.4vw,2.15rem)] font-bold leading-[1.3] tracking-tight text-[#171717]">
            I build interfaces, manage{" "}
            <span className="text-[#D92D27]">network infrastructure</span>, and collect skills along the way. Most of all, I turn people&apos;s abstractions into things that work.
          </p>

          {/* Real, human narrative with zero AI buzzwords */}
          <div className="reveal-on-scroll reveal-delay-150 mt-3.5 sm:mt-5 max-w-xl text-xs sm:text-[13.5px] leading-relaxed text-[#66645D]/90">
            <p>
              First-class computer Science graduate with a habit of picking up whatever skills a project demands. That ranges from configuring networks at total energies, designing and building web interfaces and developing backend systems. I care about things that feel solid and actually work.
            </p>
          </div>

          <div className="reveal-on-scroll reveal-delay-350 mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
            {/* <span className="rounded-full border border-[#171717]/15 bg-[#E9E6DD] px-3 py-1.5 text-[10px] font-mono font-medium uppercase tracking-[0.1em] text-[#171717]">
              First-Class Honours · 4.87 CGPA
            </span> */}
            <a
              href="/resume"
              className="btn-shimmer btn-tactile group inline-flex items-center gap-2 rounded-full bg-[#D92D27] px-5 py-2.5 text-xs font-display font-semibold text-[#171717] shadow-[0_2px_12px_rgba(232,150,60,0.25)] hover:shadow-[0_4px_24px_rgba(232,150,60,0.45)]"
            >
              <IconDownload className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>View Full Resume</span>
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                window.history.pushState(null, "", "/contact");
              }}
              className="btn-tactile group inline-flex items-center gap-2 rounded-full bg-[#DEDAD0]/75 hover:bg-[#E0DCD2] border border-[#171717]/15 hover:border-[#D92D27]/50 px-5 py-2.5 text-xs font-display font-medium text-[#171717] transition-all duration-300"
            >
              <span>Get in touch</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
