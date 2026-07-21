import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Brain, Cloud, Coins, HeartPulse, Leaf, ShieldCheck, Download, type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import { ASSETS, READY } from "@/utils/assets";

/* ── SAMPLE DATA — update names, descriptions, and pptUrl per domain.
   `pptUrl` is a placeholder ("#"); point it at the real template file. */
type Domain = {
  id: string;
  name: string;
  short: string;
  description: string;
  icon: LucideIcon;
  accent: string;   // text color class
  glow: string;     // rgba for glow
  pptUrl: string;
};

export const DOMAINS: Domain[] = [
  {
    id: "ai",
    name: "AI & Agents",
    short: "Reasoning & retrieval",
    description:
      "Build with LLMs, autonomous agents, and retrieval pipelines. From copilots to multi-agent systems that plan, act, and self-correct — bring intelligence to a real problem.",
    icon: Brain,
    accent: "text-lumen",
    glow: "rgba(74,203,235,0.55)",
    pptUrl: "#",
  },
  {
    id: "web3",
    name: "Web3 & Fintech",
    short: "On-chain & payments",
    description:
      "On-chain rails meet real-world finance. Wallets, smart contracts, DeFi tooling, or payment products — anything that moves value safely and transparently.",
    icon: Coins,
    accent: "text-gold",
    glow: "rgba(205,130,0,0.55)",
    pptUrl: "#",
  },
  {
    id: "health",
    name: "HealthTech",
    short: "Care, delivered",
    description:
      "Software that meets people where they are. Diagnostics, accessibility, mental health, or clinic workflows — technology that makes care easier to reach.",
    icon: HeartPulse,
    accent: "text-ember",
    glow: "rgba(173,13,3,0.55)",
    pptUrl: "#",
  },
  {
    id: "climate",
    name: "Climate & Energy",
    short: "Measure & move",
    description:
      "Measure, model, and move the needle. Carbon tracking, grid optimization, sustainable logistics — build tools that make a measurable dent.",
    icon: Leaf,
    accent: "text-success",
    glow: "rgba(26,158,74,0.55)",
    pptUrl: "#",
  },
  {
    id: "sec",
    name: "Security",
    short: "Defense in depth",
    description:
      "Defense-in-depth for the next generation of apps. Threat detection, secure auth, privacy tooling, or red-team utilities — keep the good guys ahead.",
    icon: ShieldCheck,
    accent: "text-lumen",
    glow: "rgba(74,203,235,0.55)",
    pptUrl: "#",
  },
  {
    id: "devtools",
    name: "Dev Infrastructure",
    short: "Tools for builders",
    description:
      "Tools that make other builders faster. CI/CD, observability, developer experience, or platform utilities — the unglamorous work that everyone relies on.",
    icon: Cloud,
    accent: "text-plasma",
    glow: "rgba(24,98,117,0.65)",
    pptUrl: "#",
  },
];

const RADIUS = 40; // % from center to node

export default function Domains() {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState(DOMAINS[0].id);
  const activeIndex = DOMAINS.findIndex((d) => d.id === activeId);
  const active = DOMAINS[activeIndex];
  const ActiveIcon = active.icon;

  // Angle for the pointer line: 0deg points right in CSS; start layout at top.
  const pointerAngle = (activeIndex / DOMAINS.length) * 360 - 90;

  return (
    <section id="domains" className="relative py-32 md:py-40 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 max-w-2xl">
          <Reveal>
            <div className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-white/25" />
              Problem domains
            </div>
            <h2 className="mt-6 font-display text-4xl md:text-5xl leading-[1.05] tracking-tightest">
              Innovation Starts with a Choice.
              <span className="block font-serif italic text-plasma">Choose your domain</span>
            </h2>
            <p className="mt-6 text-muted text-sm max-w-md">
              Six tracks, each with mentors and a prize pool. Hover a node to explore it —
              cross-track builds are welcome.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-center">
          {/* ── Radial wheel ── */}
          <Reveal>
            <div
              className="relative mx-auto w-full max-w-[440px] aspect-square"
              role="radiogroup"
              aria-label="Problem domains"
            >
              {/* Rotating ambient rings */}
              <div className="absolute inset-0 rounded-full border border-white/[0.06]" />
              <div className="absolute inset-[12%] rounded-full border border-white/[0.05]" />
              {!reduce && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `conic-gradient(from 0deg, transparent, ${active.glow}, transparent 40%)`,
                    maskImage: "radial-gradient(circle, transparent 62%, black 63%, black 66%, transparent 67%)",
                    WebkitMaskImage: "radial-gradient(circle, transparent 62%, black 63%, black 66%, transparent 67%)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                />
              )}

              {/* Pointer line from hub to active node */}
              <motion.div
                className="absolute left-1/2 top-1/2 h-px origin-left z-0"
                style={{
                  width: `${RADIUS}%`,
                  background: `linear-gradient(to right, ${active.glow}, transparent)`,
                }}
                animate={{ rotate: pointerAngle }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 120, damping: 18 }
                }
              />

              {/* Center hub */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-28 w-28 md:h-32 md:w-32 rounded-full glass flex flex-col items-center justify-center text-center">
                <div
                  className="absolute inset-0 rounded-full blur-xl -z-10 transition-colors duration-500"
                  style={{ background: active.glow, opacity: 0.25 }}
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={reduce ? undefined : { opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center"
                  >
                    <ActiveIcon className={active.accent} size={26} />
                    <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.24em] text-muted px-2">
                      {active.short}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Nodes */}
              {DOMAINS.map((d, i) => {
                const angle = ((i / DOMAINS.length) * 360 - 90) * (Math.PI / 180);
                const x = 50 + RADIUS * Math.cos(angle);
                const y = 50 + RADIUS * Math.sin(angle);
                const isActive = d.id === activeId;
                const Icon = d.icon;
                return (
                  <button
                    key={d.id}
                    role="radio"
                    aria-checked={isActive}
                    aria-label={d.name}
                    onMouseEnter={() => setActiveId(d.id)}
                    onFocus={() => setActiveId(d.id)}
                    onClick={() => setActiveId(d.id)}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <motion.span
                      className={`h-14 w-14 flex items-center justify-center rounded-2xl border backdrop-blur-md transition-colors duration-300 ${
                        isActive
                          ? "border-white/25 bg-white/[0.08]"
                          : "border-white/10 bg-white/[0.03] hover:border-white/20"
                      }`}
                      initial={false}
                      animate={{
                        scale: isActive ? 1.18 : 1,
                        boxShadow: isActive ? `0 0 28px -4px ${d.glow}` : "0 0 0px rgba(0,0,0,0)",
                      }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                      <Icon
                        size={20}
                        className={`transition-colors ${isActive ? d.accent : "text-fg/70 group-hover:text-fg"}`}
                      />
                    </motion.span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* ── Detail panel ── */}
          <Reveal delay={0.1}>
            <div className="relative rounded-3xl glass p-5 md:p-6 min-h-[220px] max-w-md flex flex-col">
              <div
                className="absolute -inset-px rounded-3xl opacity-40 blur-2xl -z-10 transition-colors duration-500"
                style={{ background: `radial-gradient(120px 120px at 20% 0%, ${active.glow}, transparent)` }}
              />
              <div className="flex-1 flex flex-col">
                <motion.div
                  key={active.id}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 flex flex-col"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-muted uppercase tracking-[0.28em]">
                      Track / {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-white/10" />
                  </div>

                  <h3 className="mt-5 font-display text-3xl md:text-4xl tracking-tightest">
                    {active.name}
                  </h3>
                  <p className="mt-4 text-sm text-muted leading-relaxed">
                    {active.description}
                  </p>
                </motion.div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Download PPT Template — placed after the entire domain section */}
        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-center text-center">
            <a
              href={READY.ppt ? ASSETS.pptTemplate : undefined}
              download={READY.ppt || undefined}
              target={READY.ppt ? "_blank" : undefined}
              rel="noopener noreferrer"
              data-cursor
              aria-disabled={!READY.ppt}
              className={`btn-gradient ${READY.ppt ? "" : "opacity-70 cursor-not-allowed"}`}
            >
              <Download size={15} className="text-lumen" />
              {READY.ppt ? "Download PPT Template" : "PPT Template · Soon"}
            </a>
            <p className="mt-3 font-mono text-[10px] text-muted uppercase tracking-[0.24em]">
              One official template for all tracks
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
