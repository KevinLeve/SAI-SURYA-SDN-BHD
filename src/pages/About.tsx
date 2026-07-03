import PageHero from "../components/PageHero";
import Seo from "../seo/Seo";
import Reveal from "../components/Reveal";
import Timeline from "../components/Timeline";
import CtaBand from "../components/CtaBand";
import { breadcrumbSchema, organizationSchema } from "../seo/schema";
import { CORE_VALUES } from "../constants/company";

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Learn about SAI SURYA SDN BHD's history, mission, vision and core values as a leading industrial recycling and waste management company in Brunei Darussalam."
        path="/about"
        jsonLd={[organizationSchema, breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])]}
      />

      <PageHero
        eyebrow="About Sai Surya"
        title="Structured Recycling, Built for Brunei's Industry"
        description="A closer look at our history, mission, vision and the values that guide every collection, every process, every partnership."
        image="/images/gallery1.jpg"
      />

      <section className="section">
        <div className="container-px grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="eyebrow">Who We Are</p>
            <h2 className="h2 mt-4">A Leading Recycling Partner</h2>
            <p className="lead mt-6">
              SAI SURYA SDN BHD is a leading recycling and waste management company in Brunei,
              specialising in scrap metal recovery, industrial waste handling and sustainable
              resource management.
            </p>
            <p className="text-steel-400 mt-4 leading-relaxed">
              With a strong operational foundation and a forward-thinking approach, we contribute
              to a cleaner, greener and more sustainable future for the industries and communities
              we serve — one structured collection at a time.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <img
              src="/images/gallery4.jpg"
              alt="Sai Surya recycling yard operations"
              className="rounded-2xl w-full aspect-[4/5] object-cover border border-white/[0.06]"
            />
          </Reveal>
        </div>
      </section>

      <section className="section bg-night-900/30">
        <div className="container-px grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="card p-10">
              <p className="eyebrow">Our Mission</p>
              <h3 className="h3 mt-4">Reliable, Responsible Recovery</h3>
              <p className="text-steel-400 mt-4 leading-relaxed">
                To deliver reliable, efficient and environmentally responsible recycling solutions
                that help industries reduce waste and maximise resource utilisation.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card p-10">
              <p className="eyebrow">Our Vision</p>
              <h3 className="h3 mt-4">Leading Sustainable Waste Management</h3>
              <p className="text-steel-400 mt-4 leading-relaxed">
                To become a trusted leader in sustainable waste management, contributing to a
                cleaner, greener future for Brunei and beyond.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-px">
          <Reveal>
            <p className="eyebrow text-center">What Drives Us</p>
            <h2 className="h2 text-center mt-4">Our Core Values</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {CORE_VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card p-8 h-full">
                  <h3 className="text-white font-semibold">{v.title}</h3>
                  <p className="text-steel-400 text-sm mt-3 leading-relaxed">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-night-900/30">
        <div className="container-px">
          <Reveal>
            <p className="eyebrow text-center">Our Journey</p>
            <h2 className="h2 text-center mt-4">Business Growth Timeline</h2>
          </Reveal>
          <div className="max-w-2xl mx-auto mt-16">
            <Timeline />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <img
              src="/images/gallery6.jpg"
              alt="Sai Surya team practicing environmental responsibility"
              className="rounded-2xl w-full aspect-[4/5] object-cover border border-white/[0.06]"
            />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow">Environmental Responsibility</p>
            <h2 className="h2 mt-4">Recovery Over Landfill, By Design</h2>
            <p className="lead mt-6">
              Every workflow at Sai Surya is designed around one principle: material that can be
              recovered should never reach a landfill. Our sorting, processing and reporting
              systems exist to make that principle measurable.
            </p>
            <p className="text-steel-400 mt-4 leading-relaxed">
              We work closely with industrial clients to help them understand and improve their
              own environmental footprint — turning routine waste management into a genuine
              sustainability program.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
