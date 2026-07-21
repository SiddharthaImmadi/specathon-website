import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { GALLERY } from "@/lib/assets";

const DWELL_MS = 2600;

// Ensure we always have enough cards to show 4–5 at once + loop smoothly.
const BASE = GALLERY.length > 0 ? GALLERY : [
   { year: "2021", src: "" },
  { year: "2022", src: "" },
  { year: "2023", src: "" },
  { year: "2024", src: "" },
  { year: "2025", src: "" },
];
// Repeat so a full row is always populated on both sides of the window.
const REPEAT = Math.max(2, Math.ceil(8 / BASE.length));
const ITEMS = Array.from({ length: REPEAT }, () => BASE).flat();
const LOOP = BASE.length; // advance one base-set, then seamlessly reset

export default function Gallery() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0); // px per card incl. gap
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  // Measure one card's width + gap for precise translation.
  useLayoutEffect(() => {
    const measure = () => {
      const card = cardRef.current;
      const track = trackRef.current;
      if (!card || !track) return;
      const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
      setStep(card.getBoundingClientRect().width + gap);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (cardRef.current) ro.observe(cardRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Auto-advance with a dwell at each position.
  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), DWELL_MS);
    return () => window.clearInterval(id);
  }, [reduce, paused]);

  // Seamless infinite reset: after sliding one full base set (into the
  // duplicate cards), snap back to 0 with the transition briefly disabled.
  // Uses setTimeout (not rAF) so it also works if the tab was backgrounded.
  const onTransitionEnd = () => {
    if (index >= LOOP) {
      setAnimate(false);
      setIndex(0);
      window.setTimeout(() => setAnimate(true), 50);
    }
  };

  // Self-heal: if the tab was hidden long enough that timers drifted, reset
  // to a clean state when it becomes visible again.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        setAnimate(false);
        setIndex(0);
        window.setTimeout(() => setAnimate(true), 50);
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  return (
    <section id="gallery" className="relative py-28 md:py-36 overflow-hidden">

      <div className="mx-auto max-w-7xl px-6 md:px-10 mb-12">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <Reveal>
            <div className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-white/25" />
              Past glimpses
            </div>
            <h2 className="mt-6 font-display text-4xl md:text-5xl leading-[1.05] tracking-tightest max-w-2xl">
              Moments from <span className="font-serif italic text-lumen">past editions</span>.
            </h2>
          </Reveal>
        </div>
      </div>

      {/* Edge fades */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 z-10 bg-gradient-to-r from-void to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 z-10 bg-gradient-to-l from-void to-transparent" />

        <div
          className="overflow-hidden px-6 md:px-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            ref={trackRef}
            onTransitionEnd={onTransitionEnd}
            className="flex gap-5 will-change-transform"
            style={{
              transform: `translate3d(-${index * step}px, 0, 0)`,
              transition: animate && !reduce ? "transform 0.85s cubic-bezier(0.22,1,0.36,1)" : "none",
            }}
          >
            {ITEMS.map((g, i) => (
              <GalleryCard key={i} cardRef={i === 0 ? cardRef : undefined} year={g.year} src={g.src} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GalleryCard({
  year,
  src,
  cardRef,
}: {
  year: string;
  src: string;
  cardRef?: React.Ref<HTMLDivElement>;
}) {
  const [ok, setOk] = useState(Boolean(src));
  return (
    <div
      ref={cardRef}
      data-cursor
      className="group relative shrink-0 w-[78%] sm:w-[46%] md:w-[31%] lg:w-[23%] aspect-[4/5] rounded-2xl glass overflow-hidden
                 transition-transform duration-500 hover:-translate-y-1"
    >
      {ok ? (
        <img
          src={src}
          alt={`SPECATHON ${year}`}
          loading="lazy"
          onError={() => setOk(false)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-plasma/30 via-indigo/20 to-transparent">
          <div className="absolute inset-0 bg-grid [background-size:32px_32px] opacity-25" />
        </div>
      )}

      {/* Lower-third overlay */}
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-void via-void/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-md px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-lumen" />
          <span className="font-display text-sm md:text-base tracking-tight text-fg">
            SPECATHON {year}
          </span>
        </div>
      </div>

      {/* Hover glow ring */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent group-hover:ring-lumen/30 transition-all duration-500 group-hover:shadow-[inset_0_0_40px_-12px_rgba(74,203,235,0.5)]" />
    </div>
  );
}
