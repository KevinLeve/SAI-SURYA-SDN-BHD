import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { COMPANY, NAV_LINKS, SERVICES } from "../constants/company";

export default function Footer() {
  return (
    <footer className="bg-night-900 border-t border-white/[0.06]">
      <div className="container-px py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <span className="font-display text-xl font-semibold text-white">SAI SURYA</span>
          <p className="text-[10px] tracking-[0.3em] text-emerald-400 uppercase mt-1">SDN BHD</p>
          <p className="lead mt-4 text-sm">
            Industrial scrap recycling and waste management, serving industries across Brunei
            Darussalam with reliability and environmental responsibility.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Navigate</h4>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-steel-400 hover:text-emerald-400 transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Services</h4>
          <ul className="space-y-3">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link to="/services" className="text-sm text-steel-400 hover:text-emerald-400 transition-colors">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Contact</h4>
          <ul className="space-y-4 text-sm text-steel-400">
            <li className="flex gap-3">
              <MapPin size={16} className="text-emerald-400 mt-0.5 shrink-0" />
              <span>{COMPANY.address.full}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="text-emerald-400 shrink-0" />
              <a href={`tel:${COMPANY.phoneRaw}`} className="hover:text-emerald-400">{COMPANY.phone}</a>
            </li>
            <li className="flex gap-3">
              <MessageCircle size={16} className="text-emerald-400 shrink-0" />
              <a href={COMPANY.whatsapp} className="hover:text-emerald-400">WhatsApp</a>
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="text-emerald-400 shrink-0" />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-emerald-400">{COMPANY.email}</a>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="text-emerald-400 mt-0.5 shrink-0" />
              <span>{COMPANY.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="container-px py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-steel-400">
          <p>© {new Date().getFullYear()} SAI SURYA SDN BHD. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-emerald-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-emerald-400">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
