import { Link } from "react-router-dom";
import { Phone, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import { COMPANY } from "../constants/company";

export default function CtaBand() {
  return (
    <section className="section">
      <div className="container-px">
        <Reveal>
          <div className="relative rounded-3xl border border-white/[0.08] bg-gradient-to-br from-night-800 to-night-900 p-10 sm:p-16 overflow-hidden text-center">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="h2">Ready to streamline your industrial waste stream?</h2>
              <p className="lead mt-4 max-w-xl mx-auto">
                Speak with our team about a collection schedule, processing plan, or sustainability
                program built around your site.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <a href={`tel:${COMPANY.phoneRaw}`} className="btn-primary">
                  <Phone size={16} /> Call {COMPANY.phone}
                </a>
                <a href={COMPANY.whatsapp} target="_blank" rel="noreferrer" className="btn-secondary">
                  <MessageCircle size={16} /> WhatsApp Us
                </a>
                <Link to="/contact" className="btn-secondary">
                  Send an Enquiry
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
