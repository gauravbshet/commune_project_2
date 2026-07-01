"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import heroImage from "../../images/hero.jpeg";

const NAV = [
  "Home",
  "Our Stories",
  "Rooms",
  "Workation",
  "Gallery",
  "FAQ's",
  "Contact Us",
];

type HeroPhase = "intro" | "zoom" | "reveal";

export function HeroSection() {
  const [phase, setPhase] = useState<HeroPhase>("intro");

  useEffect(() => {
    const zoomTimer = window.setTimeout(() => setPhase("zoom"), 900);
    const revealTimer = window.setTimeout(() => setPhase("reveal"), 2600);

    return () => {
      window.clearTimeout(zoomTimer);
      window.clearTimeout(revealTimer);
    };
  }, []);

  const isRevealed = phase === "reveal";
  const isZoomed = phase === "zoom" || isRevealed;

  return (
    <section className="relative">
      <header
        className={`absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 md:px-12 py-6 text-white transition-all duration-700 ease-out ${
          isRevealed
            ? "translate-y-0 opacity-100"
            : "-translate-y-4 opacity-0 pointer-events-none"
        }`}
      >
        <span className="font-display text-xl tracking-wide">Commune 18</span>
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm tracking-wide">
          {NAV.map((item) => (
            <a key={item} href="#" className="hover:text-[var(--amber)] transition-colors">
              {item}
            </a>
          ))}
        </nav>
        <a
          href="#"
          className="hidden lg:inline-flex items-center gap-2 text-sm tracking-wide border-b border-white/40 pb-0.5 hover:border-[var(--amber)] hover:text-[var(--amber)] transition-colors"
        >
          Check availability <span className="text-[var(--amber)]">●</span>
        </a>
      </header>

      <div className="relative h-[100dvh] min-h-screen w-full overflow-hidden">
        <div
          className={`absolute inset-0 will-change-transform transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isZoomed ? "scale-[1.08]" : "scale-100"
          }`}
        >
          <Image
            src={heroImage}
            alt="Commune 18 retreat nestled in nature"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20 transition-opacity duration-700 ${
            isRevealed ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`relative z-10 flex h-full flex-col justify-center px-6 md:px-12 max-w-3xl transition-all duration-700 ease-out ${
            isRevealed
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0 pointer-events-none"
          }`}
        >
          <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-[0.95]">
            A Quiet Place
            <br />
            You Can Rely On
          </h1>
          <p className="mt-6 max-w-md text-white/85 text-sm md:text-base normal-case">
            Secluded cottages in nature, where everything is under control — even during
            blackouts.
          </p>
        </div>

        <div
          className={`absolute left-6 bottom-8 z-10 flex flex-col gap-4 text-white/80 transition-all duration-700 ease-out ${
            isRevealed
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0 pointer-events-none"
          }`}
        >
          {["IG", "FB", "TG"].map((s) => (
            <span key={s} className="text-xs tracking-widest [writing-mode:vertical-rl]">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
