import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=1920&q=80",
    eyebrow: "Island Escapes",
    title: "Maldives, but softer.",
    subtitle: "Overwater villas, private sandbanks, silent sunsets — from ₹89,999.",
    cta: { label: "Explore Maldives", to: "/packages" },
    accent: "from-sky/60 via-mint/40 to-transparent",
  },
  {
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1920&q=80",
    eyebrow: "Alpine Wonders",
    title: "Switzerland, up close.",
    subtitle: "Glacier trains, chocolate towns, Matterhorn mornings — 7N curated.",
    cta: { label: "Alpine Journeys", to: "/packages" },
    accent: "from-lavender/50 via-sky/40 to-transparent",
  },
  {
    image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=1920&q=80",
    eyebrow: "Cultural Trails",
    title: "Japan in cherry season.",
    subtitle: "Kyoto lanes, Tokyo neon, ryokan nights. Visa on us.",
    cta: { label: "Japan Escapes", to: "/packages" },
    accent: "from-coral/40 via-sunset/40 to-transparent",
  },
  {
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=80",
    eyebrow: "Adventure",
    title: "Iceland aurora trail.",
    subtitle: "Ice caves, geysers, black beaches, dancing skies.",
    cta: { label: "Book Iceland", to: "/packages" },
    accent: "from-mint/50 via-sky/40 to-transparent",
  },
];

export function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);
  const s = slides[i];
  return (
    // <div className="relative h-[560px] md:h-[640px] w-full overflow-hidden shadow-premium">
      <div className="relative h-[70vh] min-h-[520px] md:h-[80vh] md:min-h-[640px] w-full overflow-hidden shadow-premium">
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={s.image} alt={s.title} className="absolute inset-0 h-full w-full object-cover animate-kenburns" />
          <div className={`absolute inset-0 bg-gradient-to-tr ${s.accent} mix-blend-soft-light`} />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/85 via-ocean-deep/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl text-white"
          >
            <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em]">
              <Sparkles className="h-3 w-3 text-sunset" /> {s.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[0.95]">{s.title}</h2>
            <p className="mt-3 text-white/85 text-base md:text-lg max-w-xl">{s.subtitle}</p>
            <Link
              to={s.cta.to}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-ocean-deep px-6 py-3 font-semibold shadow-premium hover:scale-[1.03] transition-transform"
            >
              {s.cta.label} <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center gap-2">
          {slides.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Slide ${k + 1}`}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: k === i ? 40 : 14,
                background: k === i ? "white" : "rgba(255,255,255,0.4)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
