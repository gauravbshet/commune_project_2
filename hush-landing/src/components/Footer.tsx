import Image from "next/image";
import logo from "../../images/logo.png";
import { ScrollReveal } from "@/components/ScrollReveal";

const MENU = [
  "Home",
  "Our Stories",
  "Rooms",
  "Workation",
  "Gallery",
  "FAQ's",
  "Contact Us",
];

const EXPERIENCES = [
  "Private Villas",
  "Restaurant & Dining",
  "Wellness & Spa",
  "Nature Trails",
  "Curated Adventures",
];

const LOCATIONS = [
  {
    label: "Chikmagalur",
    address:
      "Commune 18, Western Ghats, Chikmagalur, Karnataka 577101",
  },
];

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[var(--footer)] to-[var(--footer-deep)] text-white/75">
      <ScrollReveal direction="up">
        <div className="px-6 md:px-12 lg:px-16 pt-14 pb-20 md:pb-24">
          <div className="max-w-6xl mx-auto flex flex-col gap-12 lg:flex-row lg:gap-16">
            {/* Left — brand */}
            <div className="shrink-0 lg:max-w-[260px]">
              <div className="flex items-center gap-4">
                <Image
                  src={logo}
                  alt="COMMUNE 18 logo"
                  width={72}
                  height={72}
                  className="h-16 w-16 object-contain brightness-0 invert"
                />
                <div>
                  <p className="font-display text-2xl text-white leading-tight">
                    Commune 18
                  </p>
                  <p className="mt-1 text-sm normal-case text-white/60 tracking-wide">
                    Luxury Retreat in the Western Ghats
                  </p>
                </div>
              </div>
              <p className="mt-6 text-xs normal-case text-white/40 leading-relaxed">
                © {new Date().getFullYear()} Commune 18 | All Rights Reserved
              </p>
              <p className="mt-8 text-xs normal-case text-white/35 hidden lg:block">
                Designed with care for your stay.
              </p>
            </div>

            {/* Right — links & contact */}
            <div className="flex-1 grid sm:grid-cols-2 xl:grid-cols-4 gap-10 lg:pt-1">
              <div>
                <p className="text-xs tracking-widest text-white/45 mb-4">Menu</p>
                <ul className="flex flex-col gap-2.5 text-sm normal-case">
                  {MENU.map((item) => (
                    <li key={item}>
                      <a href="#" className="hover:text-[var(--amber)] transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs tracking-widest text-white/45 mb-4">Experiences</p>
                <ul className="flex flex-col gap-2.5 text-sm normal-case">
                  {EXPERIENCES.map((item) => (
                    <li key={item}>
                      <a href="#" className="hover:text-[var(--amber)] transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs tracking-widest text-white/45 mb-4">Locations</p>
                <ul className="flex flex-col gap-4 text-sm normal-case">
                  {LOCATIONS.map((loc) => (
                    <li key={loc.label}>
                      <span className="font-medium text-white/90">{loc.label}:</span>
                      <span className="mt-1 block text-white/60 leading-relaxed">
                        {loc.address}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs tracking-widest text-white/45 mb-4">Contact</p>
                <ul className="flex flex-col gap-2.5 text-sm normal-case">
                  <li>
                    <a
                      href="tel:+919876543210"
                      className="hover:text-[var(--amber)] transition-colors"
                    >
                      +91 98765 43210
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:stay@commune18.com"
                      className="hover:text-[var(--amber)] transition-colors"
                    >
                      stay@commune18.com
                    </a>
                  </li>
                </ul>
                <a
                  href="#"
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-[var(--amber)] px-6 py-3 text-xs font-semibold tracking-wide text-[var(--ink)] hover:bg-[var(--amber-dark)] transition-colors"
                >
                  Book Your Stay
                </a>
              </div>
            </div>
          </div>

          <p className="max-w-6xl mx-auto mt-10 pt-8 pb-2 border-t border-white/10 text-center text-xs normal-case text-white/35 lg:hidden">
            Designed with care for your stay.
          </p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
