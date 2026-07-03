import Reveal from "./Reveal";
import { TIMELINE } from "../constants/company";

export default function Timeline() {
  return (
    <div className="relative">
      <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-400/60 via-white/10 to-transparent" />
      <div className="space-y-12">
        {TIMELINE.map((item, i) => (
          <Reveal key={item.year} delay={i * 0.08}>
            <div className="relative pl-8 sm:pl-10">
              <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-emerald-400 ring-4 ring-emerald-400/15" />
              <p className="text-emerald-400 font-display text-xl font-medium">{item.year}</p>
              <h3 className="text-white font-semibold mt-1">{item.title}</h3>
              <p className="text-steel-400 text-sm mt-2 leading-relaxed max-w-2xl">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
