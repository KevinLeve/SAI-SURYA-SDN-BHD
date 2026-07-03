import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone, MessageCircle, ShieldCheck, Recycle, Users, BadgeCheck } from "lucide-react";
import Seo from "../seo/Seo";
import { organizationSchema, localBusinessSchema, faqSchema } from "../seo/schema";
import Reveal from "../components/Reveal";
import StatsBand from "../components/StatsBand";
import ServiceCard from "../components/ServiceCard";
import Testimonials from "../components/Testimonials";
import CtaBand from "../components/CtaBand";
import { COMPANY, SERVICES, GALLERY_IMAGES } from "../constants/company";

const WHY_US = [
  { icon: ShieldCheck, title: "Compliant & Safe", text: "Strict safety and environmental standards across every collection and processing job." },
  { icon: Recycle, title: "True Material Recovery", text: "Modern sorting and processing that maximises reusable value from every load." },
  { icon: Users, title: "Dedicated Account Teams", text: "A single point of contact for scheduling, reporting and site coordination." },
  { icon: BadgeCheck, title: "Transparent Pricing", text: "Honest weighing and clear documentation on every transaction, every time." },
];

export default function Home() {
  return (
    <>
      <Seo
        title="SAI SURYA SDN BHD | Industrial Scrap Recycling in Brunei"
        description="Sai Surya SDN BHD delivers trusted industrial scrap recycling, metal recycling and waste management services across Brunei Darussalam. Led by founder Arul Anthony Pillai."
        path="/"
        jsonLd={[organizationSchema, localBusinessSchema, faqSchema]}
      />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
        <img
          src="/images/hero.jpg"
          alt="Sai Surya industrial recycling site in Brunei"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night-950/80 via-night-950/85 to-night-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-night-950 via-night-950/40 to-transparent" />

        <div className="container-px relative w-full grid lg:grid-cols-[1fr_360px] gap-14 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="eyebrow"
            >
              Industrial Recycling · Brunei Darussalam
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="h1 mt-5 max-w-2xl"
            >
              Turning Industrial Waste Into Lasting Value
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lead mt-6 max-w-xl"
            >
              SAI SURYA SDN BHD is a trusted partner in industrial scrap recycling, metal recovery
              and waste management — serving factories, manufacturers and government organisations
              with reliable, environmentally responsible service.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mt-10"
            >
              <a href={`tel:${COMPANY.phoneRaw}`} className="btn-primary">
                <Phone size={16} /> Call Now
              </a>
              <a href={COMPANY.whatsapp} target="_blank" rel="noreferrer" className="btn-secondary">
                <MessageCircle size={16} /> WhatsApp
              </a>
              <Link to="/services" className="btn-secondary">
                Our Services <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>

          {/* FOUNDER TEASER CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="card p-6 backdrop-blur-md animate-floaty"
          >
            <img
              src="/images/owner.jpg"
              alt="Arul Anthony Pillai, Founder of Sai Surya SDN BHD"
              className="w-full aspect-square object-cover rounded-xl border border-emerald-400/20"
            />
            <p className="text-white font-semibold mt-4">Arul Anthony Pillai</p>
            <p className="text-emerald-400 text-xs tracking-wide uppercase mt-1">Founder & Managing Director</p>
            <p className="text-steel-400 text-sm mt-3 leading-relaxed">
              Leading Sai Surya SDN BHD with a vision to transform industrial waste into
              sustainable value across Brunei.
            </p>
            <Link to="/founder" className="link-underline text-emerald-400 text-sm inline-flex items-center gap-1 mt-4">
              Meet the Founder <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      <StatsBand />

      {/* COMPANY INTRO */}
      <section className="section">
        <div className="container-px grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <p className="eyebrow">Who We Are</p>
            <h2 className="h2 mt-4">
              A Structured, Reliable Partner in Industrial Recycling
            </h2>
            <p className="lead mt-6">
              Sai Surya SDN BHD is a professional recycling and waste management company based in
              Brunei, specialising in scrap metal collection, industrial waste handling and
              sustainable recycling solutions.
            </p>
            <p className="text-steel-400 mt-4 leading-relaxed">
              We are committed to delivering safe, efficient and environmentally responsible
              services tailored to the needs of industries and businesses — with processes designed
              to maximise material recovery while minimising environmental impact.
            </p>
            <Link to="/about" className="btn-secondary mt-8 inline-flex">
              Learn About Us <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative">
              <img
                src="/images/gallery4.jpg"
                alt="Sai Surya recycling operations"
                className="rounded-2xl w-full aspect-[4/5] object-cover border border-white/[0.06]"
              />
              <div className="absolute -bottom-6 -left-6 card p-5 hidden sm:block max-w-[220px]">
                <p className="text-white text-2xl font-display font-medium">
                  {COMPANY.founded}
                </p>
                <p className="text-steel-400 text-xs mt-1">Serving Brunei's industrial sector</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="section bg-night-900/30">
        <div className="container-px grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="card p-10">
              <p className="eyebrow">Our Mission</p>
              <h3 className="h3 mt-4">Delivering Responsible Recovery, At Scale</h3>
              <p className="text-steel-400 mt-4 leading-relaxed">
                To deliver reliable, efficient and environmentally responsible recycling solutions
                that help industries reduce waste and maximise resource utilisation.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card p-10">
              <p className="eyebrow">Our Vision</p>
              <h3 className="h3 mt-4">A Cleaner, Greener Brunei</h3>
              <p className="text-steel-400 mt-4 leading-relaxed">
                To become a trusted leader in sustainable waste management, contributing to a
                cleaner, greener future for Brunei and beyond.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container-px">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="eyebrow">What We Do</p>
                <h2 className="h2 mt-4">Comprehensive Industrial Recycling Services</h2>
              </div>
              <Link to="/services" className="link-underline text-emerald-400 text-sm inline-flex items-center gap-1 shrink-0">
                View All Services <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} title={s.title} summary={s.summary} icon={s.icon} delay={i * 0.06} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section bg-night-900/30">
        <div className="container-px">
          <Reveal>
            <p className="eyebrow text-center">Why Choose Us</p>
            <h2 className="h2 text-center mt-4">Built on Trust, Backed by Process</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {WHY_US.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="text-center sm:text-left">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-5 mx-auto sm:mx-0">
                    <item.icon size={22} className="text-emerald-400" />
                  </div>
                  <h3 className="text-white font-semibold">{item.title}</h3>
                  <p className="text-steel-400 text-sm mt-2 leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="section">
        <div className="container-px">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Inside Our Operations</p>
                <h2 className="h2 mt-4">A Look at Our Work</h2>
              </div>
              <Link to="/gallery" className="link-underline text-emerald-400 text-sm inline-flex items-center gap-1 shrink-0">
                View Gallery <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {GALLERY_IMAGES.slice(0, 4).map((img, i) => (
              <Reveal key={img.src} delay={i * 0.06}>
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="rounded-xl w-full aspect-square object-cover border border-white/[0.06] hover:opacity-90 transition-opacity"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* MAP */}
      <section className="section">
        <div className="container-px">
          <Reveal>
            <p className="eyebrow text-center">Find Us</p>
            <h2 className="h2 text-center mt-4">Based in Brunei, Ready to Serve You</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 rounded-2xl overflow-hidden border border-white/[0.06] h-[420px]">
              <iframe
                title="Sai Surya SDN BHD location map"
                src={COMPANY.mapEmbed}
                className="w-full h-full grayscale contrast-125 invert-[0.92]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
