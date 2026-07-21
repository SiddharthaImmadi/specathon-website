import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Download, MapPin, Calendar, Clock } from "lucide-react";
import { ASSETS, READY } from "@/lib/assets";
export default function Hero() {
  const spotlight = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [aboutOpen, setAboutOpen] = useState(false);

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

        {/* Wordmark */}
        <h1
          ref={titleRef}
          className="hero-title font-display font-bold leading-[0.86] text-[clamp(2.75rem,9vw,8rem)] tracking-tightest"
          aria-label="SPECATHON 2026"
        >
          <span className="overflow-hidden inline-flex">
            {title.split("").map((c, i) => (
              <span key={i} data-char className="inline-block will-change-transform">{c}</span>
            ))}
          </span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="ml-3 md:ml-6 font-serif italic bg-gradient-to-r from-lumen to-plasma bg-clip-text text-transparent"
          >
            2026
          </motion.span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.75, duration: 0.7 }}
          className="mt-6 font-display text-2xl md:text-4xl text-fg/90 tracking-tight"
        >
          A <span className="text-lumen">36-hour</span> national hackathon
        </motion.p>

        {/* About tab bar (integrated in the title container) */}
        <motion.div
          id="about"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.9, duration: 0.6 }}
          className="mt-6 scroll-mt-24 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-1 rounded-full border border-line bg-panel/50 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setAboutOpen((v) => !v)}
              aria-expanded={aboutOpen}
              className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-300 ${
                aboutOpen ? "bg-lumen/15 text-lumen shadow-[0_0_18px_-6px_rgba(74,203,235,0.6)]" : "text-fg/75 hover:text-fg"
              }`}
            >
              About
            </button>
          </div>
          <AnimatePresence initial={false}>
            {aboutOpen && (
              <motion.p
                initial={{ opacity: 0, height: 0, y: -6 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -6 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden max-w-xl text-center text-fg/60 text-base md:text-lg leading-relaxed mt-4"
              >
                Thirty-six hours to build, ship, and defend a project worth remembering —
                with mentors, prizes, and a room full of people who make things.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.05, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#register" className="btn-primary group/btn">
            Register Now
            <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
          </a>

          {READY.brochure ? (
            <a href={ASSETS.brochure} target="_blank" rel="noopener noreferrer" className="btn-gradient">
              <Download size={15} />
              Download Brochure
            </a>
          ) : (
            <span
              className="btn-gradient opacity-70 cursor-not-allowed"
              title="Brochure coming soon"
              aria-disabled="true"
            >
              <Download size={15} />
              Brochure · Soon
            </span>
          )}
        </motion.div>
      </div>
    </section>
  );
}
