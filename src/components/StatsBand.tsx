import Counter from "./Counter";
import Reveal from "./Reveal";
import { STATS } from "../constants/company";

export default function StatsBand() {
  return (
    <section className="border-y border-white/[0.06] bg-night-900/50">
      <div className="container-px py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08}>
            <div className="text-center md:text-left">
              <div className="font-display text-4xl sm:text-5xl text-white font-medium">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-xs sm:text-sm text-steel-400 mt-2 tracking-wide">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
