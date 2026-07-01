"use client";

import Image from "next/image";
import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { STAYS } from "@/lib/site-data";

export function ExploreStaysSection() {
  const [selected, setSelected] = useState(0);
  const stay = STAYS[selected];

  return (
    <section id="cottages" className="px-6 md:px-12 py-20 md:py-28 border-t border-[var(--line)]">
      <ScrollReveal direction="down">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-12">Explore Our Stays</h2>
      </ScrollReveal>

      <div className="grid md:grid-cols-[220px_1fr] gap-10 items-start">
        <ScrollReveal direction="left">
          <ul className="flex flex-col">
            {STAYS.map((item, i) => (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => setSelected(i)}
                  className={`w-full py-3 border-b border-[var(--line)] text-left text-sm tracking-wide transition-colors ${
                    i === selected
                      ? "text-[var(--amber)] font-semibold"
                      : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                  }`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={120}>
          <div className="relative rounded-2xl overflow-hidden h-[320px] sm:h-[420px]">
            <Image
              key={stay.name}
              src={stay.image}
              alt={`${stay.name} at Commune 18`}
              fill
              className="object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="absolute left-6 top-6 text-white font-display text-xl sm:text-2xl font-bold">
              {stay.name}
            </div>
            <div className="absolute left-6 bottom-6 flex flex-wrap items-center gap-4 sm:gap-6 text-white text-xs">
              <span>{stay.guests}</span>
              <span>{stay.bedrooms}</span>
              <span>{stay.price}</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
