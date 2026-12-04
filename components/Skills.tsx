"use client";

import React, { useRef } from "react";
import { useCardSpotlight } from "@/hooks/useCardSpotlight";
import { useSectionScale } from "@/hooks/useSectionScale";

const proficiencies = [
  {
    title: "Frontend & web",
    copy: "Responsive interfaces with structure, motion, and a point of view.",
    accent: "#61DAFB",
    tools: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    title: "UI/UX & product",
    copy: "From fuzzy requirements to flows that feel obvious in the hand.",
    accent: "#A259FF",
    tools: ["Figma", "User flows", "Design systems", "Prototyping"],
  },
  {
    title: "Design & graphics",
    copy: "Visual systems that carry an idea from a screen to a room.",
    accent: "#7D2AE8",
    tools: ["Canva", "Brand direction", "Event design", "Presentations"],
  },
  {
    title: "Networking & infra",
    copy: "Calm, methodical problem-solving from the cable to the console.",
    accent: "#1F3A62",
    tools: ["Cisco CLI", "LAN / WAN", "SSH", "Diagnostics"],
  },
  {
    title: "Leadership",
    copy: "Turning ambiguity into a plan a team can move with.",
    accent: "#D92D27",
    tools: ["Roadmaps", "Prioritisation", "Documentation", "Coordination"],
  },
];

export default function Skills() {
  const { handleMouseMove } = useCardSpotlight();
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useSectionScale({ watermarkRef });

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-16 sm:py-20 md:py-24 lg:py-28 will-change-transform"
    >
      {/* Grounded section header with anchored architectural watermark */}
      <div className="relative mb-8 sm:mb-10">
        {/* Monumental Watermark: "SKILLS" — Left-aligned flush with header text */}
        <div
          ref={watermarkRef}
          className="absolute left-0 -top-4 sm:-top-8 md:-top-14 pointer-events-none select-none -z-10 text-left will-change-transform overflow-visible"
          style={{
            opacity: 0.09,
            transform: "translate3d(0, 0, 0) scale(1)",
            transformOrigin: "left center",
            maskImage: "linear-gradient(to bottom, black 45%, transparent 95%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent 95%)",
          }}
          aria-hidden="true"
        >
          <span className="font-display font-black uppercase text-[clamp(3.8rem,18.5vw,9.5rem)] leading-none tracking-[-0.03em] inline-block text-[#171717] select-none whitespace-nowrap">
            SKILLS
          </span>
        </div>

        {/* Reframed header text: sits with crystal clarity in front */}
        <div className="reveal-on-scroll relative z-10 pt-1.5 sm:pt-4">
          <div>
            <h2 className="font-display text-3xl min-[360px]:text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl">
              A versatile <span className="text-[#D92D27]">build kit.</span>
            </h2>
          </div>
        </div>
      </div>

      <div className="mt-8 sm:mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {proficiencies.map((item, index) => (
          <article
            key={item.title}
            onMouseMove={handleMouseMove}
            style={{ transitionDelay: `${index * 130}ms` }}
            className="reveal-on-scroll group relative min-h-56 sm:min-h-64 sm:last:col-span-2 lg:last:col-span-1 overflow-hidden rounded-[1rem] border border-[#171717]/[0.08] bg-[#E9E6DD]/45 p-4 min-[380px]:p-5 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#171717]/25 hover:bg-[#DEDAD0]/70"
          >
            {/* Watermark Number with 3D Depth Shift */}
            <span
              className="absolute -right-4 -top-9 font-display text-8xl font-bold tracking-tighter opacity-[0.07] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-[0.16] group-hover:scale-110 pointer-events-none select-none"
              style={{ color: item.accent }}
            >
              0{index + 1}
            </span>

            {/* Indexed accent mark */}
            <span
              className="relative flex h-7 w-1.5 transition-transform duration-300 group-hover:translate-y-1"
              style={{ color: item.accent, backgroundColor: item.accent }}
            />

            <h3 className="relative mt-10 font-display text-2xl font-semibold leading-none tracking-tight text-[#171717] transition-colors duration-300 group-hover:text-[#D92D27]">
              {item.title}
            </h3>
            <p className="relative mt-3 text-xs leading-relaxed text-[#66645D] transition-colors duration-300 group-hover:text-[#171717]/90">
              {item.copy}
            </p>

            <div className="relative mt-6 flex flex-wrap gap-1.5">
              {item.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-sm border border-[#171717]/15 bg-transparent px-2 py-1 text-[10px] font-mono text-[#171717]/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#171717]/35 hover:text-[#D92D27] hover:bg-[#F1EFE8]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
