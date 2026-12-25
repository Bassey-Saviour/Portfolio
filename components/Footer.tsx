"use client";

import React from "react";
import Link from "next/link";
import { personalData } from "@/data/personal";
import CurrentlyWidget from "./CurrentlyWidget";
import {
  IconBrandMark,
  IconGithub,
  IconLinkedin,
  IconMail,
  IconArrowUpRight,
} from "./Icons";
import { useSectionScale } from "@/hooks/useSectionScale";

interface FooterColumnLink {
  label: string;
  href: string;
  scrollId?: string;
  external?: boolean;
  download?: boolean;
}

const footerColumns: { heading: string; links: FooterColumnLink[] }[] = [
  {
    heading: "Overview",
    links: [
      { label: "Home", href: "/", scrollId: "hero" },
      { label: "About", href: "/about", scrollId: "about" },
      { label: "Focus", href: "/#skills", scrollId: "skills" },
      { label: "Stack", href: "/#tools", scrollId: "tools" },
    ],
  },
  {
    heading: "Work",
    links: [
      { label: "Selected Work", href: "/work", scrollId: "work" },
      { label: "Experience", href: "/experience", scrollId: "experience" },
      {
        label: "NetProbe",
        href: "https://github.com/Bassey-Saviour/NetProbe",
        external: true,
      },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Resume", href: "/resume" },
      {
        label: "Download CV",
        href: personalData.cv.downloadUrl,
        download: true,
      },
      { label: "Contact", href: "/contact", scrollId: "contact" },
    ],
  },
];

function getSocialIcon(icon: string) {
  switch (icon) {
    case "github":
      return <IconGithub className="h-4 w-4" />;
    case "linkedin":
      return <IconLinkedin className="h-4 w-4" />;
    case "mail":
    default:
      return <IconMail className="h-4 w-4" />;
  }
}

export default function Footer() {
  const footerRef = useSectionScale({
    isTerminal: true,
    minScale: 1,
    entryStart: 0.98,
    entryEnd: 0.70,
    translateY: 20,
  });

  const handleScrollLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: FooterColumnLink
  ) => {
    if (!link.scrollId || typeof window === "undefined") return;
    const el = document.getElementById(link.scrollId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
      if (link.href.startsWith("/") && !link.href.includes("#")) {
        window.history.pushState(null, "", link.href);
      }
    }
  };

  // 10 relaxed radial monochrome spokes forming the top ~third of a giant circle centered below the bottom edge
  const spokeAngles = [-67.5, -52.5, -37.5, -22.5, -7.5, 7.5, 22.5, 37.5, 52.5, 67.5];

  return (
    <footer
      ref={footerRef}
      className="relative w-full overflow-hidden pb-0 pt-8 md:pt-5 will-change-transform"
    >
      {/* Personality & Vibe Widget Deck */}
      <div className="max-w-5xl lg:max-w-6xl mx-auto px-4 min-[380px]:px-6 sm:px-8 lg:px-12">
        <CurrentlyWidget />
      </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center overflow-hidden select-none"
        >
          <svg
            viewBox="-720 -660 1440 540"
            className="w-[760px] min-w-[760px] sm:w-[1100px] lg:w-[1360px] h-auto"
            fill="none"
          >
            <defs>
              <linearGradient
                id="footer-spoke-fade"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="-255"
                x2="0"
                y2="-650"
              >
                <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.45" />
                <stop offset="22%" stopColor="var(--signal)" stopOpacity="0.20" />
                <stop offset="50%" stopColor="var(--signal)" stopOpacity="0.065" />
                <stop offset="86%" stopColor="var(--signal)" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g fill="url(#footer-spoke-fade)">
              {spokeAngles.map((angle) => (
                <g key={angle} transform={`rotate(${angle})`}>
                  <path d="M -8 -255 L 8 -255 L 8 -355 L 15 -380 L 15 -510 L 23 -540 L 23 -650 L -23 -650 L -23 -540 L -15 -510 L -15 -380 L -8 -355 Z" />
                </g>
              ))}
            </g>
          </svg>
        </div>

      {/* Main Footer Stage */}
      <div className="relative mt-10 w-full overflow-hidden  pt-12 pb-5 sm:mt-14 sm:pt-14 sm:pb-6">
        {/* Top one-third arc of radial spokes disappearing below the bottom edge and fading softly outward */}

        {/* Multi-column editorial navigation & brand lockup */}
        <div className="reveal-on-scroll relative z-10 max-w-5xl lg:max-w-6xl mx-auto px-4 min-[380px]:px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Brand mark */}
            <div className="lg:col-span-4">
              <Link
                href="/"
                onClick={(e) => handleScrollLink(e, { label: "Home", href: "/", scrollId: "hero" })}
                className="group inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-ink transition-colors duration-200 hover:text-signal"
              >
                <IconBrandMark className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-rotate-3" />
                <span>
                  {personalData.name}
                </span>
              </Link>
              <p className="mt-3 max-w-[230px] text-xs leading-relaxed text-muted">
                Systems, product design, and interfaces built to hold up in production.
              </p>
            </div>

            {/* Structured Columns + Social Boxes */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
              {footerColumns.map((col) => (
                <div key={col.heading}>
                  <h3 className="text-xs font-medium text-muted mb-4">
                    {col.heading}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        {link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1 text-[13px] font-medium text-ink transition-colors duration-200 hover:text-signal"
                          >
                            <span>{link.label}</span>
                            <IconArrowUpRight className="h-3 w-3 opacity-45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                          </a>
                        ) : link.download ? (
                          <a
                            href={link.href}
                            download={personalData.cv.fileName}
                            className="animated-underline inline-block text-[13px] font-medium text-ink transition-colors duration-200 hover:text-signal"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            onClick={(e) => handleScrollLink(e, link)}
                            className="animated-underline inline-block text-[13px] font-medium text-ink transition-colors duration-200 hover:text-signal"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Follow / Connect Icon Squares */}
              <div>
                <h3 className="text-xs font-medium text-muted mb-4">
                  Follow
                </h3>
                <div className="flex flex-wrap items-center gap-2.5">
                  {personalData.contact.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target={social.isExternal ? "_blank" : undefined}
                      rel={social.isExternal ? "noopener noreferrer" : undefined}
                      aria-label={social.label}
                      title={social.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-ink/15 bg-paper/70 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      {getSocialIcon(social.icon)}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Centered copyright sitting comfortably inside the upper spoke arch near the bottom edge */}
          <div className="mt-28 sm:mt-40 flex items-center justify-center text-center">
            <p className="font-mono text-xs text-muted">
              © {new Date().getFullYear()} {personalData.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
