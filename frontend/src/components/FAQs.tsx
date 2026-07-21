import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

/* ── SAMPLE DATA — edit questions/answers freely.
   The `venueUrl` on the Location item is a placeholder Google Maps link. */
type Faq = {
  q: string;
  a: string;
  venueUrl?: string;
};

const FAQS: Faq[] = [
  { q: "Who can participate?", a: "Any undergraduate student with a valid college ID. Teams of 2–4 — mix colleges freely." },
  { q: "Is there a registration fee?", a: "Registration is free. A participation fee of ₹350 per head applies only after your abstract is shortlisted — nothing is due up front." },
  { q: "What should I bring?", a: "A laptop, charger, valid ID, and a project idea (or ten). Hardware, snacks, and workstation power are provided on site." },
  { q: "How does judging work?", a: "Live demos to a rotating panel. Projects are scored on functionality, originality, craft, and how clearly the story lands in five minutes." },
  { q: "Do we need to finish a project?", a: "A working prototype beats a polished pitch. Ship something demoable — judges reward progress and clarity over scope." },
  {
    q: "Location",
    a: "SPECATHON 2026 is hosted on-campus at St. Peter's Engineering College, Hyderabad. Parking is available at Gate 2; look for the SPEC volunteers in teal.",
    venueUrl: "https://maps.google.com/?q=St.+Peter's+Engineering+College+Hyderabad",
  },
];

export default function FAQs() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const current = FAQS[active];

  return (
    <section id="faq" className="relative py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <div className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-white/25" />
              Frequently asked
            </div>
            <h2 className="mt-6 font-display text-4xl md:text-5xl leading-[1.05] tracking-tightest">
              Answers, before you <span className="font-serif italic text-plasma">ask</span>.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-14">
          {/* Sidebar list */}
          <Reveal>
            <ul className="flex flex-col">
              {FAQS.map((f, i) => {
                const isActive = i === active;
                return (
                  <li key={f.q}>
                    <button
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      aria-current={isActive}
                      className="group relative w-full text-left flex items-baseline gap-4 py-4 border-b border-white/[0.06]"
                    >
                      <span
                        className={`font-mono text-[11px] tabular-nums transition-colors ${
                          isActive ? "text-lumen" : "text-muted"
                        }`}
                      >
                        /{String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-display text-xl md:text-2xl tracking-tight transition-colors ${
                          isActive ? "text-fg" : "text-fg/50 group-hover:text-fg/80"
                        }`}
                      >
                        {f.q}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="faq-active-bar"
                          className="absolute left-0 -bottom-px h-px w-full bg-gradient-to-r from-lumen via-plasma to-transparent"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* Answer panel */}
          <Reveal delay={0.1}>
            <div className="relative rounded-3xl glass p-8 md:p-10 min-h-[280px] lg:sticky lg:top-24">
              {/* Keyed re-mount crossfade — new answer mounts immediately,
                  no exit animation to wait on. */}
              <div>
                <motion.div
                  key={current.q}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center gap-2 font-mono text-[11px] text-muted uppercase tracking-[0.28em]">
                    <span className="text-lumen">/{String(active + 1).padStart(2, "0")}</span>
                    <span className="h-px w-8 bg-white/15" />
                    Answer
                  </div>
                  <h3 className="mt-5 font-display text-2xl md:text-3xl tracking-tightest">
                    {current.q}
                  </h3>
                  <p className="mt-4 text-muted leading-relaxed text-[15px]">
                    {current.a}
                  </p>

                  {current.venueUrl && (
                    <a
                      href={current.venueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor
                      className="mt-8 inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium bg-gradient-to-r from-lumen/90 to-plasma/90 text-void hover:opacity-90 transition-opacity group"
                    >
                      <MapPin size={15} />
                      Open Venue
                      <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  )}
                </motion.div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
