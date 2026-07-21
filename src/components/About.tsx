import Reveal from "./Reveal";
import Watermark from "./Watermark";

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-40">
      <Watermark />
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-white/25" />
              About the event
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 space-y-8 text-fg/75 text-lg leading-relaxed">
          <Reveal delay={0.1}>
            <p>
            SPECATHON is SPEC's flagship 36-hour hackathon, bringing together passionate innovators 
            To collaborate, build, and solve real-world challenges. With mentorship, teamwork, and continuous innovation
             It's a platform to transform bold ideas into impactful solutions.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/[0.06]">
              <Stat n="36" label="Hours non-stop" />
              <Stat n="₹1L+" label="In prizes" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display text-4xl md:text-5xl tracking-tightest text-fg">{n}</div>
      <div className="mt-2 text-xs uppercase tracking-[0.24em] text-muted">{label}</div>
    </div>
  );
}
