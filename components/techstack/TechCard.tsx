import React from "react";
import { TechTool } from "@/data/techstack";
import BrandMark from "./BrandMark";
import TechPopover from "./TechPopover";

interface TechCardProps {
  tool: TechTool;
  index: number;
  totalInRow?: number;
  isActive: boolean;
  onSelect: (name: string | null) => void;
}

export default function TechCard({
  tool,
  index,
  totalInRow = 11,
  isActive,
  onSelect,
}: TechCardProps) {
  return (
    <div
      className={`relative ${isActive ? "z-40" : "z-10"}`}
      onMouseEnter={() => window.matchMedia("(hover: hover)").matches && onSelect(tool.name)}
      onMouseLeave={() => window.matchMedia("(hover: hover)").matches && onSelect(null)}
    >
      <button
        type="button"
        onClick={() => onSelect(isActive ? null : tool.name)}
        className={`group flex h-12 w-12 items-center justify-center rounded-xl border transition-[transform,background-color,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92D27] sm:h-14 sm:w-14 ${isActive ? "-translate-y-1 border-[#171717]/30 bg-[#DEDAD0]" : "border-[#171717]/10 bg-[#E9E6DD]/80 hover:-translate-y-1 hover:border-[#171717]/25 hover:bg-[#DEDAD0]"}`}
        aria-label={`${tool.name}: ${tool.category}`}
        aria-expanded={isActive}
      >
        <BrandMark
          type={tool.type}
          color={tool.color}
          className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 sm:h-6 sm:w-6"
        />
      </button>
      <div className="hidden lg:block">
        {isActive && <TechPopover tool={tool} index={index} totalInRow={totalInRow} onClose={() => onSelect(null)} />}
      </div>
    </div>
  );
}
