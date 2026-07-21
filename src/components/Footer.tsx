import { useState } from "react";
import { Github, Instagram, Linkedin, Twitter, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { ASSETS } from "@/lib/assets";
import { Logo } from "./Logo";

/* ── SAMPLE DATA — point href at real profiles (share links to update). */
const SOCIALS: { icon: LucideIcon; label: string; href: string }[] = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Twitter, label: "Twitter / X", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line/60 pt-12 pb-8 overflow-hidden">
      <div className="absolute inset-x-0 -top-24 h-[200px] bg-gradient-to-b from-lumen/[0.06] to-transparent blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        {/* Top row: brand + nav + official logo */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Brand + socials */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative h-2.5 w-2.5 rounded-full bg-lumen shadow-cyan" />
              <span className="font-display text-base tracking-widest">
                SPEC<span className="text-plasma">·</span>ATHON <span className="text-fg/60">2026</span>
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <SocialIcon key={s.label} {...s} />
              ))}
            </div>
          </div>

          {/* Official logo — right side */}
          <OfficialLogo />
        </div>

        {/* Slim bottom bar */}
        <div className="mt-10 pt-5 border-t border-line/50 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-muted tracking-[0.24em]">
            © 2026 · SPEC TECHNICAL CLUB
          </span>

          <a
            href="#"
            data-cursor
            className="group flex items-center gap-2 text-[11px] text-muted hover:text-fg transition-colors"
            aria-label="Powered by Gradient Club"
          >
            <span className="font-mono tracking-[0.24em] uppercase">Powered by</span>
            <GradientMark />
            <span className="font-display tracking-wide text-fg/90 group-hover:text-lumen transition-colors">
              Gradient
            </span>
          </a>

          <a
            href="/admin/login"
            className="font-mono text-[11px] text-muted tracking-[0.24em] hover:text-lumen transition-colors"
          >
            ORGANIZER LOGIN
          </a>
        </div>
      </div>
    </footer>
  );
}

function OfficialLogo() {
  const [ok, setOk] = useState(true);
  if (!ok) {
    // Fallback to the inline college mark.
    return (
      <div className="flex items-center gap-2.5">
        <Logo variant="stpeters" size={34} />
        <span className="text-xs leading-tight text-fg/80">
          <span className="block font-medium">St. Peter's</span>
          <span className="block text-muted text-[10px] uppercase tracking-[0.18em]">Engineering College</span>
        </span>
      </div>
    );
  }
  return (
    <img
      src={ASSETS.collegeLogo}
      alt="St. Peter's Engineering College"
      onError={() => setOk(false)}
      className="h-12 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
    />
  );
}

function SocialIcon({ icon: Icon, label, href }: { icon: LucideIcon; label: string; href: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-cursor
      whileHover={{ y: -3, scale: 1.15, rotate: -6 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 14 }}
      className="group relative h-9 w-9 rounded-full border border-line flex items-center justify-center text-fg/80 hover:text-lumen hover:border-lumen/50 transition-colors overflow-hidden"
    >
      <span className="absolute inset-0 rounded-full bg-lumen/10 opacity-0 group-hover:opacity-100 blur-md transition-opacity" />
      <Icon size={14} className="relative z-10" />
    </motion.a>
  );
}

/* Gradient Club mark — uses the real logo if present, else an inline SVG. */
function GradientMark() {
  const [ok, setOk] = useState(true);
  if (ok) {
    return (
      <img
        src={ASSETS.gradientLogo}
        alt=""
        aria-hidden
        onError={() => setOk(false)}
        className="h-4 w-4 object-contain shrink-0"
      />
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
      <defs>
        <linearGradient id="gradientClub" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4ACBEB" />
          <stop offset="0.5" stopColor="#186275" />
          <stop offset="1" stopColor="#240E5C" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" stroke="url(#gradientClub)" strokeWidth="1.6" />
      <path d="M7 15c2-6 8-6 10 0" stroke="url(#gradientClub)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="9" r="1.5" fill="url(#gradientClub)" />
    </svg>
  );
}
