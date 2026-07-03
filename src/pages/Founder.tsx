import Seo from "../seo/Seo";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";
import { personSchema, breadcrumbSchema } from "../seo/schema";
import { COMPANY, GALLERY_IMAGES } from "../constants/company";

const ACHIEVEMENTS = [
  "Founded and grew Sai Surya SDN BHD from a single-vehicle operation into a trusted industrial recycling partner in Brunei Darussalam.",
  "Built long-term recycling contracts with manufacturing, construction and government clients.",
  "Established structured safety and processing standards across all collection and yard operations.",
  "Championed sustainability-led waste recovery programs for industrial clients across Brunei.",
];

export default function Founder() {
  return (
    <>
      <Seo
        title="Arul Anthony Pillai — Founder & Managing Director"
        description="Meet Arul Anthony Pillai, Founder and Managing Director of SAI SURYA SDN BHD, leading industrial scrap recycling and sustainable waste management in Brunei Darussalam."
        path="/founder"
        image="/images/owner.jpg"
        jsonLd={[
          personSchema,
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Founder", path: "/founder" }]),
        ]}
      />

      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="container-px grid lg:grid-cols-[380px_1fr] gap-14 items-start">
          <Reveal>
            <div className="sticky top-28">
              <img
                src="/images/owner.jpg"
                alt="Arul Anthony Pillai, Founder & Managing Director of Sai Surya SDN BHD"
                className="w-full aspect-[4/5] object-cover rounded-2xl border border-emerald-400/20 shadow-goldglow"
              />
              <div className="card p-6 mt-6">
                <p className="text-white font-semibold text-lg">{COMPANY.founder}</p>
                <p className="text-emerald-400 text-xs tracking-wide uppercase mt-1">{COMPANY.founderTitle}</p>
                <p className="text-steel-400 text-sm mt-4 leading-relaxed">
                  {COMPANY.legalName} · Brunei Darussalam
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">Founder</p>
              <h1 className="h1 mt-4">Arul Anthony Pillai</h1>
              <p className="lead mt-6">
                Driven by a strong commitment to sustainability and industrial responsibility,
                Arul leads Sai Surya SDN BHD with a clear vision — to transform waste into
                valuable resources.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-12">
                <h2 className="h3">Biography &amp; Leadership</h2>
                <p className="text-steel-400 mt-4 leading-relaxed">
                  Arul Anthony Pillai founded Sai Surya SDN BHD in Brunei Darussalam with a
                  straightforward goal: build a recycling company that industrial clients could
                  genuinely rely on. What began as a small collection operation has grown, under
                  his leadership, into a structured recycling business serving factories,
                  manufacturers, construction firms and government organisations.
                </p>
                <p className="text-steel-400 mt-4 leading-relaxed">
                  His leadership focuses on building efficient recycling systems that create
                  long-term environmental and economic impact across Brunei — combining hands-on
                  operational discipline with a long-term view of sustainability.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-12 card p-8 sm:p-10 border-l-2 border-l-emerald-400">
                <p className="eyebrow">Founder's Message</p>
                <p className="text-steel-200 mt-4 leading-relaxed italic">
                  "Every tonne of scrap we recover is a tonne that never reaches a landfill. That
                  simple idea is what built this company, and it's what continues to guide every
                  decision we make — from how we schedule a pickup to how we invest in our yard."
                </p>
                <p className="text-white text-sm font-semibold mt-5">— Arul Anthony Pillai</p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-12">
                <h2 className="h3">Industrial Journey &amp; Achievements</h2>
                <ul className="mt-5 space-y-4">
                  {ACHIEVEMENTS.map((a) => (
                    <li key={a} className="flex gap-3 text-steel-400 text-sm leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-12">
                <h2 className="h3">Mission &amp; Vision</h2>
                <div className="grid sm:grid-cols-2 gap-6 mt-5">
                  <div className="card p-6">
                    <p className="text-emerald-400 text-xs uppercase tracking-wide font-semibold">Mission</p>
                    <p className="text-steel-400 text-sm mt-2 leading-relaxed">
                      To lead Sai Surya SDN BHD in delivering reliable, responsible recycling
                      solutions that reduce industrial waste across Brunei.
                    </p>
                  </div>
                  <div className="card p-6">
                    <p className="text-emerald-400 text-xs uppercase tracking-wide font-semibold">Vision</p>
                    <p className="text-steel-400 text-sm mt-2 leading-relaxed">
                      A Brunei where industrial growth and environmental responsibility move
                      forward together.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-12">
                <h2 className="h3">Professional Gallery</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5">
                  {GALLERY_IMAGES.slice(0, 6).map((img) => (
                    <img
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="rounded-xl w-full aspect-square object-cover border border-white/[0.06]"
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
