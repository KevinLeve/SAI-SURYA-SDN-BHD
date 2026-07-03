import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import PageHero from "../components/PageHero";
import Seo from "../seo/Seo";
import CtaBand from "../components/CtaBand";
import { breadcrumbSchema } from "../seo/schema";
import { GALLERY_IMAGES } from "../constants/company";

const CATEGORIES = ["All", ...Array.from(new Set(GALLERY_IMAGES.map((g) => g.category)))];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? GALLERY_IMAGES : GALLERY_IMAGES.filter((g) => g.category === filter)),
    [filter]
  );

  const openAt = (i: number) => setLightboxIndex(i);
  const close = () => setLightboxIndex(null);
  const next = () => setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
  const prev = () => setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));

  return (
    <>
      <Seo
        title="Gallery"
        description="View SAI SURYA SDN BHD's industrial scrap recycling operations, processing yard and collection fleet across Brunei Darussalam."
        path="/gallery"
        jsonLd={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }])}
      />

      <PageHero
        eyebrow="Gallery"
        title="Inside Our Operations"
        description="A visual look at our collection, sorting and processing work across Brunei's industrial sites."
        image="/images/gallery3.jpg"
      />

      <section className="section pt-0">
        <div className="container-px">
          <div className="flex flex-wrap gap-3 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm border transition-colors ${
                  filter === cat
                    ? "bg-emerald-500 text-night-950 border-emerald-500 font-semibold"
                    : "border-white/15 text-steel-300 hover:border-emerald-400 hover:text-emerald-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {filtered.map((img, i) => (
              <motion.button
                key={img.src}
                onClick={() => openAt(i)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                className="block w-full break-inside-avoid rounded-xl overflow-hidden border border-white/[0.06] group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-night-950/95 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={close}
          >
            <button aria-label="Close" className="absolute top-6 right-6 text-white/80 hover:text-white" onClick={close}>
              <X size={28} />
            </button>
            <button
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 text-white/80 hover:text-white"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft size={32} />
            </button>
            <motion.img
              key={filtered[lightboxIndex].src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              aria-label="Next image"
              className="absolute right-4 sm:right-8 text-white/80 hover:text-white"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBand />
    </>
  );
}
