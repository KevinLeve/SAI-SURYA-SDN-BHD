import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import Seo from "../seo/Seo";
import Reveal from "../components/Reveal";
import { breadcrumbSchema, localBusinessSchema } from "../seo/schema";
import { COMPANY } from "../constants/company";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry from ${form.name || "Website"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with SAI SURYA SDN BHD for industrial scrap recycling, metal recycling and waste management services in Brunei Darussalam. Call, WhatsApp or send an enquiry."
        path="/contact"
        jsonLd={[localBusinessSchema, breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])]}
      />

      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk About Your Site"
        description="Reach out for scheduling, quotes, or a walkthrough of how we can support your industrial waste stream."
      />

      <section className="section pt-0">
        <div className="container-px grid lg:grid-cols-[1fr_1.2fr] gap-14">
          <Reveal>
            <div className="space-y-6">
              <div className="card p-6 flex gap-4">
                <MapPin size={20} className="text-emerald-400 shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold text-sm">Business Address</p>
                  <p className="text-steel-400 text-sm mt-1">{COMPANY.address.full}</p>
                </div>
              </div>
              <div className="card p-6 flex gap-4">
                <Phone size={20} className="text-emerald-400 shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold text-sm">Phone</p>
                  <a href={`tel:${COMPANY.phoneRaw}`} className="text-steel-400 text-sm mt-1 hover:text-emerald-400">
                    {COMPANY.phone}
                  </a>
                </div>
              </div>
              <div className="card p-6 flex gap-4">
                <MessageCircle size={20} className="text-emerald-400 shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold text-sm">WhatsApp</p>
                  <a href={COMPANY.whatsapp} target="_blank" rel="noreferrer" className="text-steel-400 text-sm mt-1 hover:text-emerald-400">
                    Message us directly
                  </a>
                </div>
              </div>
              <div className="card p-6 flex gap-4">
                <Mail size={20} className="text-emerald-400 shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold text-sm">Email</p>
                  <a href={`mailto:${COMPANY.email}`} className="text-steel-400 text-sm mt-1 hover:text-emerald-400">
                    {COMPANY.email}
                  </a>
                </div>
              </div>
              <div className="card p-6 flex gap-4">
                <Clock size={20} className="text-emerald-400 shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold text-sm">Working Hours</p>
                  <p className="text-steel-400 text-sm mt-1">{COMPANY.hours}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-8 sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-center text-center py-10">
                  <CheckCircle2 size={40} className="text-emerald-400 mb-4" />
                  <h3 className="h3">Thank You</h3>
                  <p className="text-steel-400 mt-3 max-w-sm">
                    Your email client should now be open with your enquiry ready to send. We'll
                    respond as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="h3 mb-2">Send an Enquiry</h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="text-xs text-steel-400 uppercase tracking-wide">Full Name *</label>
                      <input
                        required
                        id="name" name="name" value={form.name} onChange={handleChange}
                        className="mt-2 w-full bg-night-800 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="text-xs text-steel-400 uppercase tracking-wide">Company</label>
                      <input
                        id="company" name="company" value={form.company} onChange={handleChange}
                        className="mt-2 w-full bg-night-800 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="text-xs text-steel-400 uppercase tracking-wide">Email *</label>
                      <input
                        required type="email"
                        id="email" name="email" value={form.email} onChange={handleChange}
                        className="mt-2 w-full bg-night-800 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="text-xs text-steel-400 uppercase tracking-wide">Phone</label>
                      <input
                        id="phone" name="phone" value={form.phone} onChange={handleChange}
                        className="mt-2 w-full bg-night-800 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="text-xs text-steel-400 uppercase tracking-wide">Message *</label>
                    <textarea
                      required rows={5}
                      id="message" name="message" value={form.message} onChange={handleChange}
                      className="mt-2 w-full bg-night-800 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400 resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <Send size={16} /> Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-px">
          <Reveal>
            <div className="rounded-2xl overflow-hidden border border-white/[0.06] h-[420px]">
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
    </>
  );
}
