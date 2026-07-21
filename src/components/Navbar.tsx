import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links: { id: string; label: string }[] = [
  { id: "about", label: "About" },
  { id: "timeline", label: "Timeline" },
  { id: "gallery", label: "Gallery" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "backdrop-blur-xl bg-void/60 border-b border-white/[0.05]" : ""
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8 h-16 flex items-center justify-end gap-3">
          {/* Right — Register + menu */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <a
              href="#register"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-lumen/60 hover:bg-lumen/[0.06] px-4 py-2 text-[13px] transition-all"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lumen" />
              Register
            </a>

            {/* Mobile menu */}
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="md:hidden text-fg p-2"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-void/95 backdrop-blur-2xl md:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between h-16 px-6 border-b border-white/5">
              <div className="flex items-center gap-2.5">
              <Logo variant="spec" size={22} />
              <span className="font-display text-sm tracking-widest">
                GRADIENT
              </span>
              </div>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="p-2">
                <X size={20} />
              </button>
            </div>

            <nav className="flex flex-col gap-2 px-6 py-10">
              {links.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="font-display text-3xl tracking-tight py-2 border-b border-white/5"
                >
                  {l.label}
                </motion.a>
              ))}

              <a
                href="#register"
                onClick={() => setOpen(false)}
                className="btn-primary self-start mt-8"
              >
                Register your team
              </a>

              {/* St. Peter's block at bottom of mobile menu */}
              <div className="mt-10 pt-6 border-t border-white/5 flex items-center gap-3">
                <Logo variant="stpeters" size={30} />
                <div>
                  <div className="text-sm font-medium text-fg">St. Peter's</div>
                  <div className="text-[10px] uppercase tracking-[0.24em] text-muted">
                    Engineering College
                  </div>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
