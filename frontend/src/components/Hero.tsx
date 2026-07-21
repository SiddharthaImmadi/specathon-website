import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, MapPin, Calendar, Clock } from "lucide-react";
import { useCountdown } from "@/hooks/useCountdown";

export default function Hero() {
  const spotlight = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { days, hours, minutes, seconds } = useCountdown();

  // Cursor-reactive grid spotlight.
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!spotlight.current) return;
      const rect = spotlight.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      spotlight.current.style.setProperty("--x", `${x}%`);
      spotlight.current.style.setProperty("--y", `${y}%`);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Kinetic reveal of the wordmark.
  useEffect(() => {
    if (!titleRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = titleRef.current.querySelectorAll("[data-char]");
    gsap.fromTo(
      chars,
      { yPercent: 115, opacity: 0 },
      { yPercent: 0, opacity: 1, stagger: 0.03, duration: 1.05, ease: "expo.out", delay: 1.7 }
    );
  }, []);

  const title = "SPECATHON";

  return (
    <section
      id="top"
      className="group relative min-h-[100svh] flex flex-col justify-center pt-24 pb-16 overflow-hidden noise"
    >
      {/* Cursor-reactive grid */}
      <div
        ref={spotlight}
        className="absolute inset-0 bg-grid [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_var(--x,50%)_var(--y,35%),black_18%,transparent_70%)]"
        style={{ ["--x" as string]: "50%", ["--y" as string]: "35%" }}
      />
      {/* Radial glow + ambient blobs */}
      <div className="absolute inset-0 bg-radial" />
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-plasma/20 blur-[120px] animate-float" />
      <div className="absolute -bottom-40 -right-32 h-[440px] w-[440px] rounded-full bg-lumen/[0.12] blur-[120px] animate-float [animation-delay:2s]" />


      <div className="relative mx-auto max-w-5xl w-full px-6 md:px-10 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7 }}
          className="flex items-center justify-center gap-4 mb-10 flex-wrap"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-lumen/25 bg-lumen/[0.05] px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.24em] text-lumen">
            <span className="h-1.5 w-1.5 rounded-full bg-lumen animate-pulseGlow" />
            National Level
          </span>
          <div className="eyebrow flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Calendar size={11} /> 11–12 SEP 2026</span>
            <span className="h-3 w-px bg-white/20" />
            <span className="flex items-center gap-1.5"><Clock size={11} /> 36 Hours</span>
            <span className="h-3 w-px bg-white/20" />
            <span className="flex items-center gap-1.5"><MapPin size={11} /> On-campus</span>
          </div>
        </motion.div>

        {/* Wordmark: SPECATHON [2026 glass badge] */}
        <h1
          ref={titleRef}
          className="hero-title font-display font-bold leading-[0.9] text-[clamp(2.5rem,8.5vw,7.5rem)] tracking-tightest flex flex-wrap items-center justify-center gap-x-4 md:gap-x-6"
          aria-label="SPECATHON 2026"
        >
          <span className="overflow-hidden inline-flex">
            {title.split("").map((c, i) => (
              <span key={i} data-char className="inline-block will-change-transform">{c}</span>
            ))}
          </span>
          {/* 2026 — glassmorphism badge with a smooth drop-down reveal */}
          <motion.span
            initial={{ opacity: 0, y: -46, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 2.3, type: "spring", stiffness: 180, damping: 16 }}
            className="inline-flex items-center rounded-2xl border border-lumen/30 bg-white/[0.06] backdrop-blur-xl px-4 md:px-6 py-1.5 md:py-2.5
                       text-[clamp(1.5rem,4vw,3.75rem)] leading-none font-serif italic
                       bg-clip-text text-transparent [background-image:linear-gradient(90deg,#4ACBEB,#7B5CFF)]
                       shadow-[0_8px_40px_-12px_rgba(74,203,235,0.6)]"
          >
            2026
          </motion.span>
        </h1>

        {/* Countdown timer */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.6 }}
          className="mt-10 flex items-stretch gap-2 md:gap-3"
        >
          <TimeCell label="Days" value={days} />
          <Colon />
          <TimeCell label="Hrs" value={hours} />
          <Colon />
          <TimeCell label="Min" value={minutes} />
          <Colon />
          <TimeCell label="Sec" value={seconds} />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 0.7 }}
          className="mt-8 font-display text-xl md:text-3xl text-fg/90 tracking-tight"
        >
          <span className="text-lumen">36-Hour</span> National Level Hackathon
        </motion.p>

        {/* About — rounded glassmorphism container */}
        <motion.div
          id="about"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.95, duration: 0.6 }}
          className="mt-8 scroll-mt-24 max-w-2xl rounded-2xl glass px-6 py-5 md:px-8 md:py-6"
        >
          <div className="eyebrow mb-2">About SPECATHON</div>
          <p className="text-fg/70 text-sm md:text-base leading-relaxed">
            Thirty-six hours, one campus, and a room full of builders. SPECATHON is
            SPEC's flagship national hackathon — pick a problem, ship a working demo,
            and defend it in front of mentors and judges.
          </p>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.1, duration: 0.6 }}
          className="mt-10"
        >
          <a href="#register" className="btn-primary group/btn !px-8 !py-4 text-base">
            Register Now
            <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function TimeCell({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl glass px-3 md:px-5 py-2.5 md:py-3.5 min-w-[62px] md:min-w-[84px] text-center">
      <div className="font-mono text-3xl md:text-5xl tabular-nums tracking-tightest text-fg">
        {String(value).padStart(2, "0")}
      </div>
      <div className="mt-1 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.28em] text-muted">
        {label}
      </div>
    </div>
  );
}

function Colon() {
  return (
    <div className="flex items-center font-mono text-2xl md:text-4xl text-lumen/70 pb-3">:</div>
  );
}
