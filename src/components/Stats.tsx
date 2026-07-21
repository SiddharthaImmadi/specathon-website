import Reveal from "./Reveal";

/* 4-column numeric stats, directly following the Hero. */
const STATS = [
  { value: "36 hrs", label: "Time" },
  { value: "60K", label: "Prize" },
  { value: "500+", label: "abstracts previous year" },
  { value: "5+", label: "years of legacy" },
];

export default function Stats() {
  return (
    <section id="stats" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div
                data-cursor
                className="group relative rounded-2xl glass p-6 md:p-8 h-full transition-all duration-500 hover:-translate-y-1 hover:border-lumen/30"
              >
                <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-lumen/15 to-transparent blur-xl -z-10" />
                <div className="font-mono text-4xl md:text-5xl tracking-tightest text-fg">
                  {s.value}
                </div>
                <div className="mt-3 text-xs md:text-sm uppercase tracking-[0.2em] text-muted">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
