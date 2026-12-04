import React from "react";
import { TechTool } from "@/data/techstack";
import BrandMark from "./BrandMark";

interface TechPopoverProps {
  tool: TechTool;
  index: number;
  totalInRow?: number;
  onClose?: () => void;
}

export default function TechPopover({ tool, index, totalInRow = 11, onClose }: TechPopoverProps) {
  // Safe desktop horizontal alignment so popovers near edges don't overflow viewport
  let alignClass = "left-1/2 -translate-x-1/2";
  if (index <= 1) {
    alignClass = "left-0 translate-x-0";
  } else if (index >= totalInRow - 2) {
    alignClass = "right-0 left-auto translate-x-0";
  }

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`popover-enter absolute bottom-[calc(100%+10px)] ${alignClass} pointer-events-auto z-50 select-none`}
      role="tooltip"
    >
      <div className="relative min-w-60 w-max overflow-hidden rounded-2xl bg-[#222222] p-3.5 text-[#F1EFE8] shadow-[0_14px_28px_rgba(23,23,23,0.18)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F1EFE8]">
              <BrandMark type={tool.type} color={tool.color} className="h-3.5 w-3.5" />
            </div>
            <div>
            <h3 className="font-display text-sm font-bold tracking-tight text-[#F1EFE8] truncate">
              {tool.name}
            </h3>
            <p className="text-xs leading-relaxed text-[#F1EFE8]/70 text-nowrap">
              {tool.category}
            </p>
            </div>
          </div>

          {onClose && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                aria-label="Dismiss inspector"
                className="h-5 w-5 rounded-sm flex items-center justify-center text-[#F1EFE8]/60 hover:text-[#171717] hover:bg-[#F1EFE8] transition-colors text-[10px]"
              >
                ✕
              </button>
            )}
        </div>
        {/* <p className="pt-2.5 text-xs leading-relaxed text-[#F1EFE8]/70">
          {tool.category}
        </p> */}

      </div>
    </div>
  );
}
