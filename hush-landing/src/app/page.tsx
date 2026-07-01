import Image from "next/image";
import type { ReactNode } from "react";
import { HeroSection } from "@/components/HeroSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

const COTTAGES = [
  "Pine Haven",
  "Cedar Grove",
  "Juniper House",
  "Spruce Retreat",
  "Fir Hideaway",
  "Evergreen House",
  "River House",
  "Deepwood House",
  "North Grove",
  "Forest Pier",
];

const ACTIVITIES = [
  {
    title: "The Oasis Poolside Paradise",
    copy: "Dive into one of the largest pools, complete with a poolside restaurant for ultimate relaxation and dining.",
    icon: "pool",
  },
  {
    title: "Verdant Retreat & Event Lawn",
    copy: "Unwind in the lush lawn area, perfect for relaxation or hosting memorable events.",
    icon: "lawn",
  },
  {
    title: "Games Galore Arena",
    copy: "Enjoy a variety of games, from Carrom, Jenga, and Table Tennis to Badminton and beyond.",
    icon: "games",
  },
  {
    title: "Adventurer's Playground",
    copy: "Engage in thrilling activities like Archery, Pool Games, and swings for a fun-filled day.",
    icon: "archery",
  },
  {
    title: "Campfire & Tunes Under the Stars",
    copy: "Gather around the common campfire with music, creating memories under the night sky.",
    icon: "campfire",
  },
  {
    title: "Karaoke Nights",
    copy: "Sing your heart out and enjoy lively karaoke sessions with friends and family.",
    icon: "mic",
  },
  {
    title: "Virtual Reality & PlayStation Zone",
    copy: "Step into the future with immersive VR setups and exciting PlayStation games.",
    icon: "vr",
  },
  {
    title: "Blooming Bliss Garden",
    copy: "Stroll through the beautiful rose garden and explore fruit plantations featuring sapota, mango, and banana.",
    icon: "garden",
  },
  {
    title: "Bridges of Delight",
    copy: "Experience the unique Hanging Bridge and the whimsical Dancing Bridge.",
    icon: "bridge",
  },
  {
    title: "Sunlit Pool Adventures",
    copy: "Take a refreshing dip in the expansive swimming pool for a revitalizing experience.",
    icon: "sun-pool",
  },
  {
    title: "Stargazer's Haven",
    copy: "Enjoy breathtaking views of the night sky with our telescope, perfect for moon watching and stargazing.",
    icon: "telescope",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />

      {/* INTRO + STATS */}
      <section className="px-6 md:px-12 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
            <span className="text-[var(--amber)]">Commune 18</span> is where the
            Western Ghats become your private escape.
          </h2>
          <p className="text-[var(--ink-soft)] text-base md:text-lg normal-case leading-relaxed self-end">
            Discover a destination where tropical forests, misty mountains, and
            contemporary luxury exist in perfect harmony. Thoughtfully crafted
            villas, rejuvenating wellness experiences, curated adventures, and warm
            hospitality come together to create an unforgettable retreat in the heart
            of Chikmagalur.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-8 max-w-xl">
          <Stat value="9.8" label="Rated on Booking" />
          <Stat value="24/7" label="Fully autonomous" />
          <Stat value="30 km" label="Located in Chikmagalur" />
        </div>
      </section>

      {/* ATMOSPHERE GALLERY */}
      <section className="px-6 md:px-12 pb-20 md:pb-28">
        <p className="text-xs tracking-widest text-[var(--ink-soft)] mb-6">
          FEEL OUR ATMOSPHERE
        </p>
        <div className="grid md:grid-cols-[1fr_1.4fr_1fr] gap-4">
          <div className="rounded-2xl overflow-hidden h-64 md:h-auto">
            <Image
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80"
              alt="Outdoor fire pit and hot tub at dusk"
              width={500}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <h3 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
              A Place For
              <br />
              A PLACE FOR YOUR PERFECT ESCAPE
            </h3>
            <p className="mt-4 max-w-xs text-sm text-[var(--ink-soft)] normal-case">
              Where misty mountains, tropical forests, and refined luxury come together to create an unforgettable escape.
            </p>
            <a
              href="#cottages"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--amber)] px-6 py-3 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--amber-dark)] transition-colors"
            >
              Choose your Stay
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden h-64 md:h-auto">
            <Image
              src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80"
              alt="Guest reading on a cottage balcony"
              width={500}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* RESTAURANT */}
      <FeatureRow
        eyebrow={null}
        title="A Refined Restaurant Experience to Savor"
        copy="This restaurant on-property offers a curated menu rooted in quality and simplicity. Meals can also be delivered directly to your cottage — so you never have to leave your quiet space."
        img="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
        imgAlt="Plated fine-dining dish with herb garnish"
        reverse
      />

      {/* WELLNESS & SPA */}
      <FeatureRow
        eyebrow={null}
        title="Wellness & Spa for True Restoration"
        copy="A selection of rituals for real wellness: deep recovery, hot stone work, calm sauna treatment, and pool — all curated to restore body and mind."
        img="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80"
        imgAlt="Guest receiving a hot stone massage"
      />

      {/* ACTIVITIES — STORYTELLING */}
      <section className="border-t border-[var(--line)] px-6 md:px-14 lg:px-24">
        {/* Prelude */}
        <div className="max-w-6xl pt-24 pb-16">
          <p className="text-xs tracking-widest text-[var(--amber)] mb-4">
            YOUR DAYS HERE
          </p>
          <h2 className="text-4xl md:text-6xl font-extrabold max-w-2xl leading-[0.95]">
            Make Your Stay Memorable
          </h2>
          <p className="mt-6 max-w-lg text-sm text-[var(--ink-soft)] normal-case leading-relaxed">
            Every hour at HUSH unfolds at your own pace. Here is how a day might look — not a schedule, just a story waiting to happen.
          </p>
        </div>

        {/* Chapter 1 — The Water */}
        <div className="space-y-6">
        <StoryChapter
          chapter="01"
          title="The Oasis"
          headline="You wake to light. Not an alarm."
          story="The pool shimmers in the early hours before anyone else has thought to stir. You slip in. Cold at first, then perfect. The poolside kitchen opens quietly — someone leaves a coffee at the edge without being asked. Time stops having a number."
          tag="Poolside Paradise · Sunlit Pool Adventures"
          img="https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1400&q=85"
          imgAlt="Sunlit resort swimming pool in lush surroundings"
          flip={false}
        />

        {/* Chapter 2 — The Land */}
        <StoryChapter
          chapter="02"
          title="The Garden"
          headline="Some places are meant to be wandered."
          story="The rose garden holds colour you did not expect this far from the city. Between the blooms, mango and sapota trees lean in — heavy, unhurried. A hanging bridge sways just enough to remind you your body is alive. The dancing bridge does the rest."
          tag="Blooming Bliss Garden · Bridges of Delight"
          img="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1400&q=85"
          imgAlt="Lush tropical garden with hanging bridge"
          flip={true}
        />

        {/* Chapter 3 — The Thrill */}
        <StoryChapter
          chapter="03"
          title="The Playground"
          headline="Somewhere between the archery range and the swings, you stop performing adulthood."
          story="An arrow finds the target. Not the first one — but it finds it. Badminton on the lawn turns competitive before anyone intended. By the time you reach the carrom board, you have forgotten whatever it was you were worried about before you came."
          tag="Adventurer's Playground · Games Galore Arena"
          img="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1400&q=85"
          imgAlt="Outdoor archery and games area at a resort"
          flip={false}
        />

        {/* Chapter 4 — The Lawn */}
        <StoryChapter
          chapter="04"
          title="The Lawn"
          headline="The light turns slow. Everyone finds the grass."
          story="The event lawn holds the kind of silence that only happens when a group of people decide — without saying anything — to simply be still. A book. A hammock. Bare feet. No agenda. This is the hour HUSH was designed around."
          tag="Verdant Retreat & Event Lawn"
          img="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=85"
          imgAlt="Lush green event lawn at sunset"
          flip={true}
        />
        </div>

        <div className="flex justify-center py-16 md:py-24">
          <a
            href="#"
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[var(--ink)]/10 bg-[var(--amber)] px-10 py-4 text-sm font-semibold tracking-[0.12em] uppercase text-[var(--ink)] shadow-[0_12px_40px_rgba(217,147,39,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--amber-dark)] hover:shadow-[0_18px_50px_rgba(217,147,39,0.35)]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">See More</span>
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ink)] text-[var(--amber)] transition-transform duration-300 group-hover:translate-x-1">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>
      </section>

      {/* EXPLORE COTTAGES */}
      <section id="cottages" className="px-6 md:px-12 py-20 md:py-28 border-t border-[var(--line)]">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-12">
          Explore Our Cottages
        </h2>
        <div className="grid md:grid-cols-[220px_1fr] gap-10 items-start">
          <ul className="flex flex-col">
            {COTTAGES.map((name, i) => (
              <li
                key={name}
                className={`py-3 border-b border-[var(--line)] text-sm tracking-wide cursor-pointer transition-colors ${i === 0
                  ? "text-[var(--amber)] font-semibold"
                  : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                  }`}
              >
                {name}
              </li>
            ))}
          </ul>

          <div className="relative rounded-2xl overflow-hidden h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1400&q=80"
              alt="Pine Haven cottage exterior in the forest"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="absolute left-6 top-6 text-white font-display text-2xl font-bold">
              Pine Haven
            </div>
            <div className="absolute left-6 bottom-6 flex items-center gap-6 text-white text-xs">
              <span>Guests 4</span>
              <span>Bedroom 2</span>
              <span>From $325 / night</span>
            </div>
            <a
              href="#"
              className="absolute right-6 bottom-6 inline-flex items-center gap-2 rounded-full bg-[var(--amber)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--amber-dark)] transition-colors"
            >
              Book details
            </a>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* FOOTER */}
      <footer className="bg-gradient-to-b from-[var(--footer)] to-[var(--footer-deep)] text-white/70 px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-[1fr_1fr_1fr] gap-12">
          <div>
            <span className="font-display text-3xl text-white">HUSH</span>
            <p className="mt-4 text-xs normal-case max-w-xs">
              Kyiv Oblast, Ukraine
              <br />
              Vorzel, Kombainerov St, 6
            </p>
          </div>
          <div>
            <p className="text-xs tracking-widest text-white/40 mb-4">MENU</p>
            <ul className="flex flex-col gap-2 text-sm">
              {["Cottages", "Restaurant", "Wellness & Spa", "About Us"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-[var(--amber)] transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <p className="text-xs tracking-widest text-white/40 mb-4">CONTACTS</p>
            <ul className="flex flex-col gap-2 text-sm normal-case">
              <li>+380 44 123 4567</li>
              <li>stay@hushretreat.com</li>
            </ul>
            <a
              href="#"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--amber)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--amber-dark)] transition-colors"
            >
              Check availability
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[11px] text-white/30 border-t border-white/10 pt-6">
          <span>© {new Date().getFullYear()} HUSH Retreat. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[var(--amber)] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[var(--amber)] transition-colors">Facebook</a>
            <a href="#" className="hover:text-[var(--amber)] transition-colors">Telegram</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function StoryChapter({
  chapter,
  title,
  headline,
  story,
  tag,
  img,
  imgAlt,
  flip,
}: {
  chapter: string;
  title: string;
  headline: string;
  story: string;
  tag: string;
  img: string;
  imgAlt: string;
  flip: boolean;
}) {
  return (
    <div
      className={`grid md:grid-cols-2 min-h-[520px] overflow-hidden rounded-2xl ${
        flip ? "md:[&>div:first-child]:order-2" : ""
      }`}
    >
      {/* Text side */}
      <div className="flex flex-col justify-center px-8 md:px-16 py-16 relative">
        <span className="font-display text-[120px] font-extrabold text-[var(--ink)]/[0.04] leading-none select-none absolute top-8 left-8 md:left-12">
          {chapter}
        </span>
        <h3
          className="font-display text-3xl md:text-4xl font-extrabold leading-tight relative"
          style={{ textTransform: "none", letterSpacing: "-0.01em" }}
        >
          {title}
        </h3>
        <p className="mt-5 text-base md:text-lg text-[var(--ink)] font-semibold normal-case leading-snug relative max-w-md">
          {headline}
        </p>
        <p className="mt-4 text-sm text-[var(--ink-soft)] normal-case leading-relaxed relative max-w-md">
          {story}
        </p>
        <p className="mt-8 text-[11px] tracking-widest text-[var(--ink-soft)]/50 relative">
          {tag.toUpperCase()}
        </p>
      </div>
      {/* Image side */}
      <div className="relative min-h-[320px] md:min-h-0">
        <Image src={img} alt={imgAlt} fill className="object-cover" />
      </div>
    </div>
  );
}

function ActivityIcon({ name }: { name: string }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--amber)",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const paths: Record<string, ReactNode> = {
    pool: (
      <>
        <path d="M3 16c1.5 1 2.5 1 4 0s2.5-1 4 0 2.5 1 4 0 2.5-1 4 0 2.5 1 2 0" />
        <path d="M3 20c1.5 1 2.5 1 4 0s2.5-1 4 0 2.5 1 4 0 2.5-1 4 0 2.5 1 2 0" />
        <path d="M7 12V6a2 2 0 0 1 4 0v6" />
        <circle cx="16" cy="6" r="2" />
      </>
    ),
    lawn: (
      <>
        <path d="M4 20c0-5 3-8 8-8s8 3 8 8" />
        <path d="M12 12V4" />
        <path d="M9 7l3-3 3 3" />
      </>
    ),
    games: (
      <>
        <circle cx="8" cy="8" r="4" />
        <rect x="13" y="13" width="8" height="8" rx="1" />
        <path d="M5.5 8h5M8 5.5v5" />
      </>
    ),
    archery: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.6" fill="var(--amber)" />
        <path d="M2 12h3M19 12h3" />
      </>
    ),
    campfire: (
      <>
        <path d="M12 3c1 3-2 4-2 7a3 3 0 1 0 6 0c0-1-1-1.5-1-1.5.5 2-1 2.5-1 1.5C14 8 12 6 12 3Z" />
        <path d="M4 20c2-1 4-1 8-1s6 0 8 1" />
      </>
    ),
    mic: (
      <>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0" />
        <path d="M12 18v3M9 21h6" />
      </>
    ),
    vr: (
      <>
        <rect x="2" y="8" width="20" height="9" rx="3" />
        <circle cx="8" cy="12.5" r="1.6" />
        <circle cx="16" cy="12.5" r="1.6" />
        <path d="M10.5 11.5h3" />
      </>
    ),
    garden: (
      <>
        <path d="M12 21V11" />
        <path d="M12 11c0-4-3-6-6-6 0 4 2 6 6 6Z" />
        <path d="M12 14c0-3 3-5 6-5 0 3-2 5-6 5Z" />
      </>
    ),
    bridge: (
      <>
        <path d="M2 17c2-4 18-4 20 0" />
        <path d="M5 17v3M10 17v3M14 17v3M19 17v3" />
      </>
    ),
    "sun-pool": (
      <>
        <circle cx="17" cy="6" r="2.5" />
        <path d="M17 1.5v1M17 9.5v1M21.5 6h1M12.5 6h1M20 3l-.7.7M14.7 8.3l-.7.7M20 9l-.7-.7M14.7 3.7l-.7-.7" />
        <path d="M3 17c1.5 1 2.5 1 4 0s2.5-1 4 0 2.5 1 4 0 2.5-1 4 0" />
        <path d="M3 20.5c1.5 1 2.5 1 4 0s2.5-1 4 0 2.5 1 4 0 2.5-1 4 0" />
      </>
    ),
    telescope: (
      <>
        <path d="M4 17 17 7" />
        <rect x="14.5" y="4.5" width="3.5" height="9" rx="1" transform="rotate(35 16.25 9)" />
        <path d="M4 17l-1.5 3.5L6 19" />
        <path d="M19 4l1.5-1M21 6l1-1.5" />
        <circle cx="9" cy="4" r="0.6" fill="var(--amber)" />
      </>
    ),
  };

  return (
    <svg {...common} aria-hidden="true">
      {paths[name] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl md:text-4xl font-extrabold text-[var(--amber)]">
        {value}
      </p>
      <p className="mt-1 text-xs text-[var(--ink-soft)] normal-case">{label}</p>
    </div>
  );
}

function FeatureRow({
  title,
  copy,
  img,
  imgAlt,
  reverse,
}: {
  eyebrow: string | null;
  title: string;
  copy: string;
  img: string;
  imgAlt: string;
  reverse?: boolean;
}) {
  return (
    <section className="px-6 md:px-12 py-16 md:py-24">
      <div
        className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${reverse ? "" : "md:[&>div:first-child]:order-2"
          }`}
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight max-w-sm">
            {title}
          </h2>
          <p className="mt-5 max-w-sm text-sm text-[var(--ink-soft)] normal-case leading-relaxed">
            {copy}
          </p>
          <a
            href="#"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--amber)] px-6 py-3 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--amber-dark)] transition-colors"
          >
            Book details
          </a>
        </div>
        <div className="relative rounded-2xl overflow-hidden h-72 md:h-96">
          <Image src={img} alt={imgAlt} fill className="object-cover" />
        </div>
      </div>
    </section>
  );
}
