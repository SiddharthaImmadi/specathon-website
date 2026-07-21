import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import Watermark from "./Watermark";
import { GALLERY } from "@/utils/assets";

const ITEMS =
  GALLERY.length > 0
    ? GALLERY
    : [
        { year: "2022", src: "" },
        { year: "2023", src: "" },
        { year: "2024", src: "" },
        { year: "2025", src: "" },
      ];

const N = ITEMS.length;
const DWELL_MS = 3500;

/** Nearest signed offset of i from active, wrapped for an infinite loop. */
function relOffset(i: number, active: number) {
  let rel = ((i - active) % N + N) % N;
  if (rel > N / 2) rel -= N;
  return rel;
}

export default function Gallery() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % N), DWELL_MS);
    return () => window.clearInterval(id);
  }, [reduce, paused]);

  const go = (dir: number) => setActive((a) => (a + dir + N) % N);

  return (
    <section id="gallery" className="relative py-28 md:py-36 overflow-hidden">
      <Watermark />
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <div className="text-center">
            <div className="eyebrow inline-flex items-center gap-3">
              <span className="h-px w-8 bg-white/25" />
              SPECATHON 2026 <span className="text-lumen">×</span> GRADIENT
              <span className="h-px w-8 bg-white/25" />
            </div>
            <h2 className="mt-6 font-display text-4xl md:text-5xl leading-[1.05] tracking-tightest">
              Moments from <span className="font-serif italic text-lumen">Past Editions</span>
            </h2>
          </div>
        </Reveal>
      </div>

      {/* Coverflow stage */}
      <div
        className="relative mt-14 h-[420px] md:h-[540px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {ITEMS.map((it, i) => {
          const rel = relOffset(i, active);
          const isActive = rel === 0;
          const abs = Math.abs(rel);
          const visible = abs <= 2;
          return (
            <motion.div
              key={it.year}
              className="absolute left-1/2 top-1/2 w-[68vw] sm:w-[42vw] md:w-[32vw] lg:w-[26vw] aspect-[4/5]"
              style={{ translate: "-50% -50%" }}
              initial={false}
              animate={{
                x: `${rel * 60}%`,
                scale: isActive ? 1 : abs === 1 ? 0.78 : 0.62,
                opacity: visible ? (isActive ? 1 : abs === 1 ? 0.7 : 0.35) : 0,
                filter: isActive ? "grayscale(0) brightness(1)" : "grayscale(1) brightness(0.7)",
                zIndex: 30 - abs * 10,
              }}
              transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Slide year={it.year} src={it.src} active={isActive} />
            </motion.div>
          );
        })}

        {/* Controls */}
        <StageButton side="left" onClick={() => go(-1)} />
        <StageButton side="right" onClick={() => go(1)} />
      </div>

      {/* Dots */}
      <div className="mt-8 flex items-center justify-center gap-2">
        {ITEMS.map((it, i) => (
          <button
            key={it.year}
            aria-label={`Go to ${it.year}`}
            onClick={() => setActive(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === active ? "w-8 bg-lumen" : "w-1.5 bg-white/25 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function Slide({ year, src, active }: { year: string; src: string; active: boolean }) {
  const [ok, setOk] = useState(Boolean(src));
  return (
    <div
      data-cursor
      className={`relative h-full w-full rounded-2xl glass overflow-hidden transition-shadow duration-500 ${
        active ? "shadow-[0_20px_60px_-20px_rgba(74,203,235,0.5)] ring-1 ring-lumen/30" : ""
      }`}
    >
      {ok ? (
        <img
          src={src}
          alt={`SPECATHON ${year}`}
          loading="lazy"
          onError={() => setOk(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-plasma/30 via-indigo/20 to-transparent">
          <div className="absolute inset-0 bg-grid [background-size:32px_32px] opacity-25" />
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-void via-void/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-md px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-lumen" />
          <span className="font-display text-sm md:text-base tracking-tight text-fg">
            SPECATHON {year}
          </span>
        </div>
      </div>
    </div>
  );
}

function StageButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      aria-label={side === "left" ? "Previous" : "Next"}
      onClick={onClick}
      className={`absolute top-1/2 -translate-y-1/2 z-40 h-11 w-11 rounded-full glass border border-white/10 flex items-center justify-center text-fg/80 hover:text-lumen hover:border-lumen/50 transition-all ${
        side === "left" ? "left-4 md:left-10" : "right-4 md:right-10"
      }`}
    >
      {side === "left" ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
    </button>
  );
}
