import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Film, X, Play } from "lucide-react";
import { Header } from "./../components/site/Header";
import { Footer } from "./../components/site/Footer";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Travel Gallery — Photos & Videos | Circuit Travels" },
      { name: "description", content: "A visual journal of our travellers' journeys — beaches, cities, mountains, wildlife. Photos & video postcards from around the world." },
      { property: "og:title", content: "Travel Gallery — Circuit Travels" },
      { property: "og:description", content: "Photos and videos from destinations we love." },
      { property: "og:url", content: "/gallery" },
      { property: "og:image", content: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

type Photo = { src: string; label: string; place: string; span?: string };
type Video = { id: string; title: string; place: string; thumb: string };

const photos: Photo[] = [
  { src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80", label: "Eiffel evenings", place: "Paris, France", span: "md:row-span-2" },
  { src: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80", label: "Overwater blues", place: "Maldives" },
  { src: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80", label: "Souk sunset", place: "Marrakech, Morocco" },
  { src: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80", label: "Alpine hush", place: "Swiss Alps", span: "md:col-span-2" },
  { src: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80", label: "Neon lanes", place: "Tokyo, Japan" },
  { src: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&w=1200&q=80", label: "Rice terraces", place: "Bali, Indonesia" },
  { src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80", label: "Colosseum light", place: "Rome, Italy" },
  { src: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80", label: "Cliff villages", place: "Amalfi, Italy", span: "md:row-span-2" },
  { src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80", label: "Marina lights", place: "Dubai, UAE" },
  { src: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1200&q=80", label: "Cherry season", place: "Kyoto, Japan" },
  { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80", label: "Aurora nights", place: "Iceland", span: "md:col-span-2" },
  { src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80", label: "Turquoise coast", place: "Santorini, Greece" },
  { src: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1200&q=80", label: "Safari plains", place: "Kenya" },
  { src: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1200&q=80", label: "London bridges", place: "London, UK" },
];

const videos: Video[] = [
  { id: "K4TOrB7at0Y", title: "Aerial Maldives", place: "Maldives", thumb: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80" },
  { id: "hlWiI4xVXKY", title: "Streets of Tokyo", place: "Tokyo, Japan", thumb: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80" },
  { id: "1La4QzGeaaQ", title: "Swiss Alps Journey", place: "Switzerland", thumb: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80" },
  { id: "5ZLtcTZP2js", title: "Dubai from above", place: "Dubai, UAE", thumb: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80" },
  { id: "F2rIkY2iPzw", title: "Bali dreamscapes", place: "Bali, Indonesia", thumb: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80" },
  { id: "6v2L2UGZJAM", title: "Iceland in 4K", place: "Iceland", thumb: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1200&q=80" },
];

function GalleryPage() {
  const [tab, setTab] = useState<"photos" | "videos">("photos");
  const [lightbox, setLightbox] = useState<Photo | null>(null);
  const [playing, setPlaying] = useState<Video | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative bg-hero text-ocean-deep overflow-hidden">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-sunset/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-sky/40 blur-3xl" />
        <div className="container-page relative py-14 sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-[11px] font-bold uppercase text-black tracking-[0.18em]">
            <Camera className="h-3.5 w-3.5 text-black" /> Travel Gallery
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-4xl md:text-5xl font-bold leading-tight text-black max-w-3xl">
            Moments from Every <span className="text-gradient-sunset">Journey</span>.
          </h1>
          <p className="mt-4 max-w-xl text-black text-base sm:text-lg">
            Real frames from real trips. Skim the photos, press play on the videos — then pick where you're going next.
          </p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full bg-white/70 backdrop-blur p-1 shadow-glass">
            <button
              onClick={() => setTab("photos")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${tab === "photos" ? "bg-sunset-gradient text-white shadow-glow" : "text-black hover:bg-white"}`}
            >
              <Camera className="h-4 w-4" /> Photos
            </button>
            <button
              onClick={() => setTab("videos")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${tab === "videos" ? "bg-sunset-gradient text-white shadow-glow" : "text-black hover:bg-white"}`}
            >
              <Film className="h-4 w-4" /> Videos
            </button>
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {tab === "photos" ? (
          <motion.section
            key="photos"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="container-page py-12 sm:py-16"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
              {photos.map((p) => (
                <button
                  key={p.src}
                  onClick={() => setLightbox(p)}
                  className="group relative aspect-square overflow-hidden rounded-2xl sm:rounded-3xl shadow-glass hover:shadow-premium transition-all"
                >
                  <img src={p.src} alt={p.label} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </button>
              ))}

            </div>
          </motion.section>
        ) : (
          <motion.section
            key="videos"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="container-page py-12 sm:py-16"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {videos.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setPlaying(v)}
                  className="group relative overflow-hidden rounded-3xl shadow-glass hover:shadow-premium transition-all text-left"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img src={v.thumb} alt={v.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/80 via-transparent to-black/20" />
                    <div className="absolute inset-0 grid place-items-center">
                      <span className="grid h-16 w-16 sm:h-20 sm:w-20 place-items-center rounded-full bg-white/95 text-ocean-deep shadow-premium group-hover:scale-110 transition-transform">
                        <Play className="h-7 w-7 sm:h-8 sm:w-8 fill-current ml-1" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 bg-card">
                    <p className="text-[10px] uppercase tracking-wider text-coral font-bold">{v.place}</p>
                    <p className="mt-1 font-display text-base sm:text-lg font-bold text-black">{v.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Photo lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-ocean-deep/90 backdrop-blur-sm grid place-items-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/95 text-ocean-deep" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightbox.src} alt={lightbox.label} className="w-full max-h-[80vh] object-contain rounded-2xl" />
              <div className="mt-3 text-white text-center">
                <p className="text-[11px] uppercase tracking-wider opacity-80">{lightbox.place}</p>
                <p className="font-display text-lg sm:text-xl font-bold">{lightbox.label}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video player */}
      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-ocean-deep/90 backdrop-blur-sm grid place-items-center p-4"
            onClick={() => setPlaying(null)}
          >
            <button className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white/95 text-ocean-deep" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-premium"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube.com/embed/${playing.id}?autoplay=1&rel=0`}
                title={playing.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
