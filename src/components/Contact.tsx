import { Mail, Phone, User, GraduationCap, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
/* ── SAMPLE DATA — replace names, phones, emails with real coordinators. */
type Coordinator = {
  role: string;
  kind: "Faculty" | "Student";
  name: string;
  title: string;
  phone: string;
  email: string;
  icon: LucideIcon;
  accent: string;
  glow: string;
};

const COORDINATORS: Coordinator[] = [
  {
    role: "Faculty Coordinator",
    kind: "Faculty",
    name: "Dr. A. Placeholder",
    title: "Dept. of Computer Science · SPEC",
    phone: "+91 90000 00001",
    email: "faculty.coordinator@stpetershyd.com",
    icon: GraduationCap,
    accent: "text-gold",
    glow: "rgba(205,130,0,0.4)",
  },
  {
    role: "Student Coordinator",
    kind: "Student",
    name: "S. Placeholder",
    title: "Lead Organizer · SPEC Club",
    phone: "+91 90000 00002",
    email: "student.coordinator@stpetershyd.com",
    icon: User,
    accent: "text-lumen",
    glow: "rgba(74,203,235,0.4)",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <div className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-white/25" />
              Get in touch
            </div>
            <h2 className="mt-6 font-display text-4xl md:text-5xl leading-[1.05] tracking-tightest">
              Questions? Talk to a <span className="font-serif italic text-lumen">human</span>.
            </h2>
            <p className="mt-6 text-muted text-sm max-w-md">
              Reach a coordinator directly — we reply within a working day.
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] block mt-2 opacity-70">
                Sample details · update before launch
              </span>
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {COORDINATORS.map((c, i) => (
            <Reveal key={c.role} delay={i * 0.08}>
              <Card c={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ c }: { c: Coordinator }) {
  const Icon = c.icon;
  return (
    <motion.div
      data-cursor
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative rounded-3xl glass p-8 overflow-hidden"
    >
      <div
        className="absolute -top-16 -right-16 h-40 w-40 rounded-full blur-3xl opacity-40 group-hover:opacity-70 transition-opacity duration-500"
        style={{ background: c.glow }}
      />

      <div className="flex items-center justify-between">
        <span className="eyebrow">{c.role}</span>
        <div className={`h-12 w-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center ${c.accent}`}>
          <Icon size={18} />
        </div>
      </div>

      <div className="mt-8">
        <div className="font-display text-2xl md:text-3xl tracking-tightest">{c.name}</div>
        <div className="mt-1 text-sm text-muted">{c.title}</div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col gap-3">
        <a
          href={`tel:${c.phone.replace(/\s/g, "")}`}
          className="flex items-center gap-3 text-sm text-fg/80 hover:text-lumen transition-colors group/link"
        >
          <span className="h-8 w-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover/link:border-lumen/40 transition-colors">
            <Phone size={13} />
          </span>
          {c.phone}
        </a>
        <a
          href={`mailto:${c.email}`}
          className="flex items-center gap-3 text-sm text-fg/80 hover:text-lumen transition-colors group/link break-all"
        >
          <span className="h-8 w-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover/link:border-lumen/40 transition-colors shrink-0">
            <Mail size={13} />
          </span>
          {c.email}
        </a>
      </div>
    </motion.div>
  );
}
