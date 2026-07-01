"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import heroImage from "../../images/hero.jpeg";
import { HERO_REVEAL_MS, HERO_WELCOME_MS } from "@/lib/hero-timing";

const WELCOME_BRAND = "Commune 18";
const LETTER_STAGGER_MS = 70;
const LETTER_START_DELAY_MS = 450;

type HeroPhase = "welcome" | "zoom" | "reveal";

export function HeroSection() {
  const [phase, setPhase] = useState<HeroPhase>("welcome");

  useEffect(() => {
    const zoomTimer = window.setTimeout(() => setPhase("zoom"), HERO_WELCOME_MS);
    const revealTimer = window.setTimeout(() => setPhase("reveal"), HERO_REVEAL_MS);

    return () => {
      window.clearTimeout(zoomTimer);
      window.clearTimeout(revealTimer);
    };
  }, []);

  const isRevealed = phase === "reveal";
  const isZoomed = phase === "zoom" || isRevealed;
  const showWelcome = phase === "welcome";

  return (
    <section id="home" className="relative">
      <div className="relative h-[100dvh] min-h-screen w-full overflow-hidden">
        <div
          className={`absolute inset-0 will-change-transform transition-all duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isZoomed ? "scale-[1.08]" : "scale-100"
          } ${showWelcome ? "blur-[6px] brightness-75" : "blur-0 brightness-100"}`}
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
          className={`absolute inset-0 bg-black/50 backdrop-blur-[2px] ${
            showWelcome ? "hero-welcome-overlay opacity-100" : "opacity-0 transition-opacity duration-700"
          }`}
        />

        <div
          className={`hero-welcome absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center ${
            showWelcome ? "hero-welcome--active" : "hero-welcome--exit"
          }`}
        >
          <span className="hero-welcome__prefix font-serif-display text-xl md:text-2xl text-white/80 tracking-[0.28em] uppercase">
            Welcome to
          </span>
          <span
            className="hero-welcome__brand mt-4 font-serif-display text-5xl md:text-7xl lg:text-8xl text-[var(--amber)] leading-none"
            aria-label={WELCOME_BRAND}
          >
            {WELCOME_BRAND.split("").map((char, index) => (
              <span
                key={`${char}-${index}`}
                className={`hero-welcome__letter ${char === " " ? "w-[0.35em]" : ""}`}
                style={{
                  animationDelay: `${(LETTER_START_DELAY_MS + index * LETTER_STAGGER_MS) / 1000}s`,
                }}
                aria-hidden="true"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>
          <span className="hero-welcome__line mt-8 h-px w-24 origin-center bg-[var(--amber)]/70" />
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
      </div>
    </section>
  );
}
