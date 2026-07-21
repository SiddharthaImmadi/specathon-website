import { useState } from "react";
import { Instagram, Mail, Linkedin, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { ASSETS } from "@/utils/assets";

/* ── SAMPLE DATA — point href at real handles (share links to update). */
const SOCIALS: { icon: LucideIcon; label: string; href: string }[] = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Mail, label: "Email", href: "mailto:hello@specathon.dev" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line/60 pt-14 pb-8 overflow-hidden">
      <div className="absolute inset-x-0 -top-24 h-[200px] bg-gradient-to-b from-lumen/[0.06] to-transparent blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        {/* Center — social handles */}
        <div className="flex items-center justify-center gap-4">
          {SOCIALS.map((s) => (
            <SocialIcon key={s.label} {...s} />
          ))}
        </div>

        {/* Bottom bar: © left · Powered by Gradient right */}
        <div className="mt-10 pt-6 border-t border-line/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-[11px] text-muted tracking-[0.24em]">
            © SPECATHON 2026
          </span>

          <a
            href="/admin/login"
            className="font-mono text-[10px] text-muted/70 tracking-[0.24em] hover:text-lumen transition-colors order-3 sm:order-2"
          >
            ORGANIZER LOGIN
          </a>

          <a
            href="#"
            data-cursor
            className="group flex items-center gap-2 text-[11px] text-muted hover:text-fg transition-colors order-2 sm:order-3"
            aria-label="Powered by Gradient"
          >
            <span className="font-mono tracking-[0.24em] uppercase">Powered by</span>
            <GradientMark />
            <span className="font-display tracking-wide text-fg/90 group-hover:text-lumen transition-colors">
              Gradient
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon: Icon, label, href }: { icon: LucideIcon; label: string; href: string }) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      aria-label={label}
      data-cursor
      whileHover={{ y: -3, scale: 1.15 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 14 }}
      className="group relative h-11 w-11 rounded-full border border-line flex items-center justify-center text-fg/80 hover:text-lumen hover:border-lumen/50 transition-colors overflow-hidden"
    >
      <span className="absolute inset-0 rounded-full bg-lumen/10 opacity-0 group-hover:opacity-100 blur-md transition-opacity" />
      <Icon size={16} className="relative z-10" />
    </motion.a>
  );
}

/* Gradient mark — uses the real logo if present, else an inline SVG. */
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
