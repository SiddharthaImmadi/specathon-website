import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

/* ── SAMPLE DATA — event run-of-show. Edit freely. */
type Step = {
  time: string;
  day: string;
  title: string;
  note: string;
};

const STEPS: Step[] = [
  { time: "09:00", day: "Sep 11", title: "Doors open", note: "Check-in, badges, swag, and breakfast." },
  { time: "10:30", day: "Sep 11", title: "Opening ceremony", note: "Rules, tracks, and the starting gun." },
  { time: "11:00", day: "Sep 11", title: "Hacking begins", note: "The clock starts. Twenty-four hours." },
  { time: "14:00", day: "Sep 11", title: "Mentor floor-walk", note: "Every table, every hour, on the hour." },
  { time: "20:00", day: "Sep 11", title: "Midnight demos", note: "Dinner, then show what you've got." },
  { time: "03:00", day: "Sep 12", title: "The dark hours", note: "Coffee, cold pizza, quiet keyboards." },
  { time: "11:00", day: "Sep 12", title: "Code freeze", note: "Commit what you have. Pencils down." },
  { time: "12:00", day: "Sep 12", title: "Judging & closing", note: "Demos, awards, and a very long nap." },
];

export default function Timeline() {
  const reduce = useReducedMotion();
  return (
    <section id="timeline" className="relative">
      {reduce ? <StaticTrack /> : <PinnedTrack />}
    </section>
  );
}

/* ── Pinned horizontal scroll ─────────────────────────────────────── */

function PinnedTrack() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateActiveIndex = () => {
      const card = track.querySelector<HTMLElement>(".timeline-card");
      const cardWidth = card?.getBoundingClientRect().width ?? 380;
      const safeWidth = Math.max(cardWidth, 280);
      const nextIndex = Math.min(STEPS.length - 1, Math.max(0, Math.round(track.scrollLeft / safeWidth)));
      setActiveIndex(nextIndex);
    };

    updateActiveIndex();
    track.addEventListener("scroll", updateActiveIndex, { passive: true });
    window.addEventListener("resize", updateActiveIndex);

    return () => {
      track.removeEventListener("scroll", updateActiveIndex);
      window.removeEventListener("resize", updateActiveIndex);
    };
  }, []);

  const scrollTimeline = (direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>(".timeline-card");
    const cardWidth = card?.getBoundingClientRect().width ?? 380;
    const distance = Math.max(280, Math.round(cardWidth + 24));
    const nextLeft =
      direction === "left"
        ? Math.max(0, track.scrollLeft - distance)
        : Math.min(track.scrollWidth - track.clientWidth, track.scrollLeft + distance);

    track.scrollTo({ left: nextLeft, behavior: "smooth" });
  };

  const lineFill = `${(activeIndex / Math.max(1, STEPS.length - 1)) * 100}%`;

  return (
    <div className="relative">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Header */}
        <div className="mx-auto mb-10 w-full max-w-7xl px-6 md:mb-16 md:px-10">
          <h2 className="max-w-xl font-display text-4xl leading-[1.05] tracking-tightest md:text-5xl">
            TIMELINE
          </h2>
        </div>

        {/* Timeline container with side buttons */}
        <div className="relative mx-auto flex w-full max-w-7xl items-center gap-4 px-6 md:px-10">
          {/* Left button */}
          <button
            type="button"
            onClick={() => scrollTimeline("left")}
            className="flex shrink-0 h-11 w-11 items-center justify-center rounded-full border border-line bg-panel/70 backdrop-blur-md transition hover:border-lumen hover:text-lumen"
            aria-label="Scroll timeline left"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Track wrapper with line */}
          <div className="relative flex-1 overflow-hidden">
            <div className="absolute left-0 right-0 top-[80px] h-px bg-white/10 z-0" />
            <div
              className="absolute left-0 top-[80px] h-px bg-gradient-to-r from-plasma via-lumen to-plasma transition-all duration-300 z-0"
              style={{ width: lineFill }}
            />
            {/* Track */}
            <div ref={trackRef} className="flex items-center gap-0 overflow-x-auto scroll-smooth pl-6 pr-6 pb-6 will-change-transform scrollbar-hide relative z-10" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
              <div className="relative flex items-center">
                {STEPS.map((s, i) => (
                  <Milestone key={s.title} step={s} index={i} active={i <= activeIndex} />
                ))}
              </div>
            </div>
          </div>

          {/* Right button */}
          <button
            type="button"
            onClick={() => scrollTimeline("right")}
            className="flex shrink-0 h-11 w-11 items-center justify-center rounded-full border border-line bg-panel/70 backdrop-blur-md transition hover:border-lumen hover:text-lumen"
            aria-label="Scroll timeline right"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

function Milestone({ step, index, active }: { step: Step; index: number; active: boolean }) {
  const above = index % 2 === 0;
  return (
    <div className="timeline-card relative flex shrink-0 w-[78vw] flex-col sm:w-[380px]">
      {/* Card above or below the line */}
      <div className={`px-4 ${above ? "order-1 mb-6" : "order-3 mt-6"}`}>
        <motion.div
          initial={false}
          animate={{
            opacity: active ? 1 : 0.35,
            y: active ? 0 : above ? -8 : 8,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl glass p-6"
        >
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
            <span>{step.day}</span>
            <span className="h-2 w-px bg-white/20" />
            <span className="text-fg/80">{step.time}</span>
          </div>
          <div className="mt-3 font-display text-xl tracking-tight md:text-2xl">{step.title}</div>
        </motion.div>
      </div>

      {/* Milestone node on the line - hidden */}
      <div className="order-2 flex h-[40px] items-center px-4" />
    </div>
  );
}

/* ── Reduced-motion fallback: plain horizontal scroller ───────────── */

function StaticTrack() {
  return (
    <div className="py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10 mb-12">
        <Reveal>
          <div className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-white/25" />
            Run of show
          </div>
          <h2 className="mt-6 font-display text-4xl md:text-5xl leading-[1.05] tracking-tightest">
            Twenty-four hours, <span className="font-serif italic text-lumen">plotted</span>.
          </h2>
        </Reveal>
      </div>
      <div className="flex gap-4 overflow-x-auto px-6 pb-6 snap-x snap-mandatory md:px-10">
        {STEPS.map((s) => (
          <div key={s.title} className="timeline-card snap-start shrink-0 w-[280px] rounded-2xl glass p-6">
            <div className="h-3 w-3 rounded-full bg-lumen" />
            <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
              {s.day} · {s.time}
            </div>
            <div className="mt-2 font-display text-xl tracking-tight">{s.title}</div>
            <div className="mt-2 text-sm text-muted">{s.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
