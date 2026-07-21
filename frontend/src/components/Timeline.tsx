import Reveal from "./Reveal";
import Watermark from "./Watermark";

/* ── SAMPLE DATA — event run-of-show. Edit freely. */
type Step = { time: string; day: string; title: string; note: string };

const STEPS: Step[] = [
  { time: "09:00", day: "Sep 11", title: "Doors open", note: "Check-in, badges, swag, and breakfast." },
  { time: "10:30", day: "Sep 11", title: "Opening ceremony", note: "Rules, tracks, and the starting gun." },
  { time: "11:00", day: "Sep 11", title: "Hacking begins", note: "The clock starts. Thirty-six hours." },
  { time: "14:00", day: "Sep 11", title: "Mentor floor-walk", note: "Every table, every hour, on the hour." },
  { time: "20:00", day: "Sep 11", title: "Midnight demos", note: "Dinner, then show what you've got." },
  { time: "03:00", day: "Sep 12", title: "The dark hours", note: "Coffee, cold pizza, quiet keyboards." },
  { time: "18:00", day: "Sep 12", title: "Code freeze", note: "Commit what you have. Pencils down." },
  { time: "20:00", day: "Sep 12", title: "Judging & closing", note: "Demos, awards, and a very long nap." },
];

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-28 md:py-36 overflow-hidden">
      <Watermark />
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="text-center mb-16">
          <Reveal>
            <div className="eyebrow inline-flex items-center gap-3">
              <span className="h-px w-8 bg-white/25" />
              Run of show
              <span className="h-px w-8 bg-white/25" />
            </div>
            <h2 className="mt-6 font-display text-4xl md:text-5xl leading-[1.05] tracking-tightest">
              Thirty-six hours, <span className="font-serif italic text-lumen">plotted</span>
            </h2>
          </Reveal>
        </div>

        <ol className="relative">
          {/* Central connector line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px md:-translate-x-1/2 bg-gradient-to-b from-transparent via-lumen/40 to-transparent" />

          {STEPS.map((s, i) => {
            const left = i % 2 === 0;
            return (
              <Reveal key={`${s.day}-${s.time}-${s.title}`} delay={0.04} x={left ? -24 : 24}>
                <li className="relative md:grid md:grid-cols-2 md:gap-x-12 pl-12 md:pl-0 pb-10 last:pb-0 group">
                  {/* Node */}
                  <span className="absolute left-4 md:left-1/2 top-2 md:-translate-x-1/2 h-4 w-4 rounded-full bg-void border-2 border-lumen shadow-[0_0_18px_-2px_rgba(74,203,235,0.7)] z-10">
                    <span className="absolute inset-0 rounded-full border border-lumen/40 group-hover:animate-ping" />
                  </span>

                  {/* Card */}
                  <div className={left ? "md:col-start-1 md:text-right md:pr-6" : "md:col-start-2 md:pl-6"}>
                    <div className="rounded-2xl glass p-5 md:p-6 transition-all duration-500 hover:-translate-y-1 hover:border-lumen/30">
                      <div className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-muted ${left ? "md:justify-end" : ""}`}>
                        <span>{s.day}</span>
                        <span className="h-2 w-px bg-white/20" />
                        <span className="text-fg/80">{s.time}</span>
                      </div>
                      <div className="mt-2 font-display text-xl md:text-2xl tracking-tight">{s.title}</div>
                      <div className="mt-1.5 text-muted text-sm leading-relaxed">{s.note}</div>
                    </div>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
