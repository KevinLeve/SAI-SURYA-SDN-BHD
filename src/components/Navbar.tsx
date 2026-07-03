import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, COMPANY } from "../constants/company";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-night-950/85 backdrop-blur-md border-b border-white/[0.06]" : "bg-transparent"
      }`}
    >
      <div className="container-px flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <span className="font-display text-lg sm:text-xl font-semibold text-white tracking-wide">
            SAI SURYA
          </span>
          <span className="hidden sm:inline text-[10px] tracking-[0.3em] text-emerald-400 uppercase mt-1">
            SDN BHD
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-colors link-underline ${
                  isActive ? "text-emerald-400" : "text-steel-300 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${COMPANY.phoneRaw}`}
            className="flex items-center gap-2 text-sm text-steel-300 hover:text-emerald-400 transition-colors"
          >
            <Phone size={15} />
            {COMPANY.phone}
          </a>
          <Link to="/contact" className="btn-primary !px-6 !py-2.5 text-xs">
            Request a Quote
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-night-950/98 backdrop-blur-md border-b border-white/[0.06] overflow-hidden"
          >
            <div className="container-px py-6 flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `text-base ${isActive ? "text-emerald-400" : "text-steel-200"}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a href={`tel:${COMPANY.phoneRaw}`} className="text-base text-steel-200">
                {COMPANY.phone}
              </a>
              <Link to="/contact" className="btn-primary w-full" onClick={() => setOpen(false)}>
                Request a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
