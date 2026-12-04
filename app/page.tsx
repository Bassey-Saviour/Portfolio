import React from "react";
import Navbar from "@/components/Navbar";
import SectionTracker from "@/components/SectionTracker";
import ScrollReveal from "@/components/ScrollReveal";
import CommandPalette from "@/components/command/CommandPalette";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import TechStack from "@/components/TechStack";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { IntroProvider } from "@/components/loading/IntroContext";
import LoadingScreen from "@/components/loading/LoadingScreen";
import Noise from "@/components/Noise";

export default function Home() {
  return (
    <IntroProvider>
      {/* Editorial Minimal Loading Screen (Clean white curtain with kinetic asterisk & progress) */}
      <LoadingScreen />

      <div className="site-shell relative min-h-screen text-[#171717] selection:bg-[#D92D27] selection:text-[#F1EFE8]">
        <Noise
          patternSize={250}
          patternRefreshInterval={3}
          patternAlpha={32}
        />

      {/* Top Fixed Navigation */}
      <Navbar />

      {/* Global Interactive Command Palette (Cmd + K / Ctrl + K) */}
      <CommandPalette />

      {/* Global Scroll Reveal Observer */}
      <ScrollReveal />

      {/* Subtle Floating Section Tracker (Bottom Right) */}
      <SectionTracker />

      {/* Main Content Spine */}
      <main className="relative z-10 w-full overflow-x-clip">
        <Hero />
        <div className="max-w-5xl lg:max-w-6xl mx-auto px-4 min-[380px]:px-6 sm:px-8 lg:px-12">
          <About />
          <Skills />
          <TechStack />
          <Work />
          <Experience />
          <Contact />
          <Footer />
        </div>
      </main>
      </div>
    </IntroProvider>
  );
}
