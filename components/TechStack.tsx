"use client";

import React, { useEffect, useRef, useState } from "react";
import { techStackData, type TechTool } from "@/data/techstack";
import TechCard from "./techstack/TechCard";
import BrandMark from "./techstack/BrandMark";
import { useSectionScale } from "@/hooks/useSectionScale";

export type { TechTool };

const toolRows = [
  {
    id: "frontend",
    label: "Frontend & Core Languages",
    tools: techStackData.filter((t) => t.row === 1),
  },
  {
    id: "backend",
    label: "Backend, Database & Cloud",
    tools: techStackData.filter((t) => t.row === 2),
  },
  {
    id: "design-infra",
    label: "Design, Workflow & Networking",
    tools: techStackData.filter((t) => t.row === 3),
  },
];

export default function TechStack() {
  const [activeToolName, setActiveToolName] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useSectionScale({ watermarkRef });
  const activeTool = techStackData.find((tool) => tool.name === activeToolName);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveToolName(null);
    };
    const closeOnOutsideTap = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setActiveToolName(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideTap);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideTap);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tools"
      className="py-16 sm:py-20 md:py-24 lg:py-28 section-rule relative will-change-transform"
    >
      {/* Grounded section header with anchored architectural watermark */}
      <div className="relative mb-8 sm:mb-12 z-10">
        {/* Monumental Watermark: "TOOLS" — Left-aligned flush with header text */}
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
          <span className="font-display font-black uppercase text-[clamp(4.0rem,19vw,9.5rem)] leading-none tracking-[-0.03em] inline-block text-[#171717] select-none whitespace-nowrap">
            TOOLS
          </span>
        </div>

        {/* Reframed header text: sits with crystal clarity in front */}
        <div className="reveal-on-scroll relative z-10 pt-1.5 sm:pt-4">
          <div>
            <h2 className="font-display text-3xl min-[360px]:text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl">
              Tools with <span className="text-[#D92D27]">taste.</span>
            </h2>
          </div>
        </div>
      </div>

      <div ref={containerRef} className="relative z-20">
        {/* 3 Organized Rows Matching Reference Design */}
        <div className="reveal-on-scroll reveal-delay-200 flex flex-col gap-6 sm:gap-8 max-w-4xl mx-auto">
          {toolRows.map((row) => (
            <div key={row.id} className="flex flex-col items-center">
              <span className="text-[10px] sm:text-[10.5px] font-mono tracking-widest uppercase text-[#66645D]/60 mb-2.5 sm:mb-3">
                {row.label}
              </span>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
                {row.tools.map((tool, index) => (
                  <TechCard
                    key={tool.name}
                    tool={tool}
                    index={index}
                    totalInRow={row.tools.length}
                    isActive={activeToolName === tool.name}
                    onSelect={setActiveToolName}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        {activeTool && (
          <div className="mt-5 flex items-center gap-3 rounded-lg border border-[#171717]/15 bg-[#DEDAD0] px-4 py-3 lg:hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F1EFE8]">
              <BrandMark type={activeTool.type} color={activeTool.color} className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-bold tracking-tight text-[#171717]">{activeTool.name}</p>
              <p className="mt-0.5 text-xs text-[#66645D]">{activeTool.category}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
