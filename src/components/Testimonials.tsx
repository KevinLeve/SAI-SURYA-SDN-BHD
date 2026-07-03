import { Quote } from "lucide-react";
import Reveal from "./Reveal";
import { TESTIMONIALS } from "../constants/company";

export default function Testimonials() {
  return (
    <section className="section bg-night-900/30">
      <div className="container-px">
        <Reveal>
          <p className="eyebrow text-center">Client Trust</p>
          <h2 className="h2 text-center mt-4">What Our Partners Say</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="card p-8 h-full flex flex-col">
                <Quote size={22} className="text-emerald-400 mb-5" />
                <p className="text-steel-300 text-sm leading-relaxed flex-1">"{t.quote}"</p>
                <div className="mt-6 pt-6 border-t border-white/[0.06]">
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-steel-400 text-xs mt-0.5">{t.company}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
