"use client";

import { useEffect, useState } from "react";
import { HERO_REVEAL_MS } from "@/lib/hero-timing";
import { NAV_ITEMS } from "@/lib/site-data";

export function SiteHeader() {
  const [revealed, setRevealed] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setRevealed(true), HERO_REVEAL_MS);

    const onScroll = () => {
      setSolid(window.scrollY > window.innerHeight * 0.75);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(revealTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const showSolid = solid || menuOpen;

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 px-6 md:px-12 py-5 transition-all duration-500 ease-out ${
          revealed
            ? "translate-y-0 opacity-100"
            : "-translate-y-4 opacity-0 pointer-events-none"
        } ${
          showSolid
            ? "bg-white text-[var(--ink)] shadow-[0_4px_24px_rgba(24,24,19,0.08)] border-b border-[var(--line)]"
            : "bg-transparent text-white"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="font-display text-xl tracking-wide shrink-0">
            Commune 18
          </a>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm tracking-wide">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-[var(--amber)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className={`hidden lg:inline-flex items-center gap-2 text-sm tracking-wide pb-0.5 transition-colors ${
                showSolid
                  ? "border-b border-[var(--ink)]/25 hover:border-[var(--amber)] hover:text-[var(--amber)]"
                  : "border-b border-white/40 hover:border-[var(--amber)] hover:text-[var(--amber)]"
              }`}
            >
              Check availability <span className="text-[var(--amber)]">●</span>
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                showSolid
                  ? "border-[var(--line)] text-[var(--ink)] hover:border-[var(--forest)]"
                  : "border-white/30 text-white hover:border-white/60"
              }`}
            >
              <span className="relative block h-3.5 w-4">
                <span
                  className={`absolute left-0 block h-0.5 w-4 bg-current transition-all duration-300 ${
                    menuOpen ? "top-[6px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] block h-0.5 w-4 bg-current transition-all duration-300 ${
                    menuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-0.5 w-4 bg-current transition-all duration-300 ${
                    menuOpen ? "top-[6px] -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          aria-label="Close menu overlay"
          className="absolute inset-0 bg-black/40"
          onClick={closeMenu}
        />

        <nav
          className={`absolute inset-x-0 top-[72px] mx-4 rounded-2xl border border-[var(--line)] bg-white p-6 shadow-[0_20px_60px_rgba(24,24,19,0.15)] transition-all duration-300 ${
            menuOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="block rounded-xl px-4 py-3 text-sm font-medium normal-case text-[var(--ink)] transition-colors hover:bg-[var(--cream)] hover:text-[var(--amber)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[var(--amber)] px-6 py-3 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--amber-dark)] transition-colors"
          >
            Check availability
          </a>
        </nav>
      </div>
    </>
  );
}
