import PageHero from "../components/PageHero";
import Seo from "../seo/Seo";
import Reveal from "../components/Reveal";
import ServiceCard from "../components/ServiceCard";
import CtaBand from "../components/CtaBand";
import { breadcrumbSchema } from "../seo/schema";
import { SERVICES } from "../constants/company";

export default function Services() {
  return (
    <>
      <Seo
        title="Our Services"
        description="Explore SAI SURYA SDN BHD's full range of industrial scrap recycling, metal recycling, waste collection and processing services across Brunei Darussalam."
        path="/services"
        jsonLd={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])}
      />

      <PageHero
        eyebrow="Our Services"
        title="End-to-End Industrial Recycling Services"
        description="From scheduled scrap collection to full-scale processing and sustainability consultation — everything your site needs from a single trusted partner."
        image="/images/gallery2.jpg"
      />

      <section className="section">
        <div className="container-px grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <ServiceCard
              key={s.slug}
              title={s.title}
              summary={s.summary}
              detail={s.detail}
              icon={s.icon}
              delay={i * 0.06}
            />
          ))}
        </div>
      </section>

      <section className="section bg-night-900/30">
        <div className="container-px grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="eyebrow">Our Process</p>
            <h2 className="h2 mt-4">How We Work With Your Site</h2>
            <div className="mt-8 space-y-6">
              {[
                { step: "01", title: "Site Assessment", text: "We evaluate your waste stream and design a collection schedule that fits your operations." },
                { step: "02", title: "Scheduled Collection", text: "Our fleet collects scrap on a reliable schedule, with transparent weighing on every pickup." },
                { step: "03", title: "Sorting & Processing", text: "Material is sorted, cut and baled at our yard to meet downstream specifications." },
                { step: "04", title: "Reporting & Recovery", text: "Clients receive clear documentation, supporting sustainability and compliance reporting." },
              ].map((s) => (
                <div key={s.step} className="flex gap-5">
                  <span className="font-display text-2xl text-emerald-400/60 font-medium">{s.step}</span>
                  <div>
                    <h3 className="text-white font-semibold">{s.title}</h3>
                    <p className="text-steel-400 text-sm mt-1 leading-relaxed">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <img
              src="/images/gallery5.jpg"
              alt="Sai Surya scrap processing yard"
              className="rounded-2xl w-full aspect-[4/5] object-cover border border-white/[0.06]"
            />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
