"use client";

import { useRef } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";

const REVIEWS = [
  {
    rating: 5,
    date: "March 2026",
    text: "An absolutely magical stay surrounded by misty mountains. The villas are beautifully designed and the staff made us feel completely at home.",
    initials: "AK",
    name: "Ananya K.",
  },
  {
    rating: 5,
    date: "February 2026",
    text: "Commune 18 exceeded every expectation. Waking up to birdsong, the spa treatments, and the forest views — we didn't want to leave.",
    initials: "RS",
    name: "Rahul S.",
  },
  {
    rating: 5,
    date: "January 2026",
    text: "Perfect romantic getaway. Private, peaceful, and luxurious without being pretentious. The curated dining experience was a highlight.",
    initials: "PM",
    name: "Priya M.",
  },
  {
    rating: 4,
    date: "December 2025",
    text: "Our family had the most memorable vacation. The nature trails, pool, and warm hospitality made it special for both kids and adults.",
    initials: "DV",
    name: "David V.",
  },
  {
    rating: 5,
    date: "November 2025",
    text: "The Western Ghats setting is breathtaking. Every detail feels thoughtfully considered — from the rooms to the wellness programs.",
    initials: "SL",
    name: "Sarah L.",
  },
  {
    rating: 5,
    date: "October 2025",
    text: "A rare find in Chikmagalur. Elegant, serene, and genuinely restorative. We are already planning our return visit.",
    initials: "MJ",
    name: "Michael J.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill={i < rating ? "var(--amber)" : "none"}
          stroke={i < rating ? "var(--amber)" : "var(--line)"}
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M10 1.5l2.35 4.76 5.25.77-3.8 3.7.9 5.23L10 13.77l-4.7 2.47.9-5.23-3.8-3.7 5.25-.77L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-label="Google review" role="img">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("[data-review-card]");
    const gap = 20;
    const amount = card ? card.offsetWidth + gap : track.clientWidth * 0.85;
    track.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-[var(--cream)] px-6 md:px-12 py-20 md:py-28 border-t border-[var(--line)]">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="down">
          <h2 className="font-serif-display text-4xl md:text-5xl text-[var(--ink)] text-center leading-tight">
            What Our Guests Say
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-[var(--line)] bg-white px-6 py-5 shadow-[0_8px_30px_rgba(24,24,19,0.06)] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <span className="font-display text-4xl font-extrabold text-[var(--ink)] leading-none">
              4.8
            </span>
            <div className="flex flex-col gap-1">
              <StarRating rating={5} />
              <span className="text-sm text-[var(--ink-soft)] normal-case">
                Based on 128 reviews
              </span>
            </div>
          </div>

          <a
            href="#"
            className="inline-flex w-fit items-center justify-center rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[var(--footer-deep)]"
          >
            Write a review
          </a>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={200}>
          <div className="relative mt-10">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-[var(--cream)] to-transparent md:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-[var(--cream)] to-transparent md:block" />

          <div
            ref={trackRef}
            className="scrollbar-hide -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-2"
          >
            {REVIEWS.map((review) => (
              <article
                key={`${review.name}-${review.date}`}
                data-review-card
                className="flex w-[85vw] shrink-0 snap-start flex-col rounded-2xl border border-[var(--line)] bg-white p-6 shadow-[0_8px_30px_rgba(24,24,19,0.06)] sm:w-[320px] md:w-[calc((100%-2.5rem)/3)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <StarRating rating={review.rating} />
                  <time className="text-xs text-[var(--ink-soft)] normal-case whitespace-nowrap">
                    {review.date}
                  </time>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--ink-soft)] normal-case">
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--forest)]/10 text-sm font-semibold text-[var(--forest)]">
                      {review.initials}
                    </span>
                    <span className="truncate text-sm font-medium text-[var(--ink)] normal-case">
                      {review.name}
                    </span>
                  </div>
                  <GoogleIcon />
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scroll("prev")}
              aria-label="Previous reviews"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] shadow-sm transition-colors hover:border-[var(--forest)] hover:text-[var(--forest)]"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M11 4 6 9l5 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll("next")}
              aria-label="Next reviews"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] shadow-sm transition-colors hover:border-[var(--forest)] hover:text-[var(--forest)]"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M7 4l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
