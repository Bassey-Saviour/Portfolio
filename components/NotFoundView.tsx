"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconBrandMark } from "./Icons";

const QUICK_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function NotFoundView() {
  const pathname = usePathname();

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#F1EFE8] text-[#171717]">
      {/* Minimal Top Bar */}
      <header className="relative z-20 border-b border-[#171717]/15">
        <div className="mx-auto flex max-w-5xl lg:max-w-6xl items-center px-4 min-[380px]:px-6 sm:px-8 lg:px-12 py-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 transition-transform duration-200 hover:scale-[1.02]"
          >
            <IconBrandMark className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 transition-transform duration-300 group-hover:-rotate-3" />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#171717]">
              <span className="text-[#D92D27]">Saviour</span> Bassey
            </span>
          </Link>
        </div>
      </header>

      {/* Centered 404 Stage */}
      <section className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:py-12">
        {/* Portfolio 6-Point Asterisk Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <svg
            viewBox="-215 -215 430 430"
            style={{
              width: "clamp(260px, 38vw, 440px)",
              height: "clamp(260px, 38vw, 440px)",
            }}
            className="shrink-0 select-none motion-safe:animate-[spin_60s_linear_infinite]"
          >
            <g fill="#171717" opacity="0.065">
              {[0, 60, 120].map((angle) => (
                <rect
                  key={angle}
                  x={-180}
                  y={-18}
                  width={360}
                  height={36}
                  transform={`rotate(${angle})`}
                />
              ))}
            </g>
          </svg>
        </div>

        {/* Centerpiece: 4 [Tight Spiral 0] 4 + Message + CTA */}
        <div className="relative z-10 flex flex-col items-center">
          <div
            aria-label="404"
            className="flex items-center justify-center gap-1 sm:gap-1.5 select-none"
          >
            <span
              style={{ fontSize: "clamp(6.5rem, 16vw, 11.5rem)" }}
              className="font-display font-black leading-none tracking-tight text-[#171717]"
            >
              4
            </span>

            {/* Chunky short-arm asterisk replacing the 0 */}
            <svg
              aria-hidden="true"
              viewBox="-48 -48 96 96"
              style={{
                width: "clamp(5.2rem, 12.8vw, 9.2rem)",
                height: "clamp(5.2rem, 12.8vw, 9.2rem)",
              }}
              className="shrink-0 motion-safe:animate-[spin_24s_linear_infinite]"
            >
              <g fill="#D92D27">
                {[0, 60, 120].map((angle) => (
                  <rect
                    key={angle}
                    x={-44}
                    y={-13}
                    width={88}
                    height={26}
                    transform={`rotate(${angle})`}
                  />
                ))}
              </g>
            </svg>

            <span
              style={{ fontSize: "clamp(6.5rem, 16vw, 11.5rem)" }}
              className="font-display font-black leading-none tracking-tight text-[#171717]"
            >
              4
            </span>
          </div>

          <h1 className="mt-4 font-display text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-[#171717]">
            Page Not Found
          </h1>

          <p className="mt-1.5 max-w-sm text-[11px] sm:text-xs leading-relaxed text-[#66645D]">
            Sorry, we couldn&apos;t find anything at{" "}
            {pathname ? (
              <code className="font-mono text-[#171717] break-all">
                {pathname}
              </code>
            ) : (
              "that route"
            )}
            .
          </p>

          <Link
            href="/"
            className="btn-tactile mt-4 inline-flex items-center justify-center bg-[#D92D27] px-4 py-2 font-display text-[11px] font-semibold tracking-tight text-[#F1EFE8] transition-colors duration-200 hover:bg-[#171717]"
          >
            Back To Home
          </Link>

          <nav
            aria-label="Quick portfolio links"
            className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[10px] text-[#66645D]"
          >
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="animated-underline transition-colors hover:text-[#171717]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
