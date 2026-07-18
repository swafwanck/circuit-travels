import { createFileRoute } from "@tanstack/react-router";
import { Header } from "./../components/site/Header";
import { Footer } from "./../components/site/Footer";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Circuit Travels — Plan Your Trip" },
      { name: "description", content: "Tell us your dream trip. A travel concierge replies within 24 hours." },
      { property: "og:title", content: "Contact Circuit Travels" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="container-page py-16 md:py-20 grid lg:grid-cols-[1fr_1.2fr] gap-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-sunset font-bold">Get in touch</p>
          <h1 className="mt-2 font-display text-5xl md:text-6xl font-bold">Let's design your <span className="text-coral">next chapter</span>.</h1>
          <p className="mt-4 text-black text-lg">Drop us a line — a real human will reply within 24 hours with a personal itinerary draft.</p>

          <div className="mt-10 space-y-4">
            {[
              { i: Mail, l: "Email", v: "hello@voyara.travel" },
              { i: Phone, l: "Phone", v: "+971 4 555 0199" },
              { i: MessageCircle, l: "WhatsApp", v: "+971 50 555 0199" },
              { i: MapPin, l: "Office", v: "Boulevard Plaza, Downtown Dubai, UAE" },
            ].map((c, i) => (
              <div key={i} className="flex items-start gap-4 rounded-2xl bg-card p-4 shadow-glass">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sunset-gradient text-white shadow-glow"><c.i className="h-5 w-5" /></span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-black font-semibold">{c.l}</p>
                  <p className="mt-0.5 font-semibold text-black">{c.v}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form className="rounded-3xl bg-card p-8 shadow-premium text-black space-y-4">
          <div className="grid text-black sm:grid-cols-2 gap-3">
            <Field label="Full name" className="text-black" placeholder="Your name" />
            <Field label="Email" className="text-black" placeholder="you@email.com" type="email" />
          </div>
          <div className="grid text-black sm:grid-cols-2 gap-3">
            <Field label="Phone" className="text-black" placeholder="+1 555 000 0000" type="tel" />
            <Field label="Subject" className="text-black" placeholder="Maldives in March" />
          </div>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-black">Tell us about your dream trip</span>
            <textarea rows={5} className="mt-1 w-full rounded-2xl bg-secondary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary resize-none" placeholder="Where, when, with whom, and what mood?" />
          </label>
          <button type="button" className="w-full rounded-2xl bg-sunset-gradient py-3.5 font-semibold text-white shadow-glow hover:scale-[1.01] transition-transform">
            Send to a travel concierge
          </button>
          <p className="text-[11px] text-black text-center">We'll never share your details. Replies within 24h.</p>
        </form>
      </section>

      <section className="container-page pb-20">
        <div className="overflow-hidden rounded-3xl shadow-premium">
          <iframe
            title="Circuit Travels office"
            src="https://www.openstreetmap.org/export/embed.html?bbox=55.265%2C25.190%2C55.290%2C25.210&amp;layer=mapnik"
            className="w-full h-[400px] border-0"
            loading="lazy"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs  font-semibold uppercase tracking-wider text-black">{label}</span>
      <input {...rest} className="mt-1 w-full rounded-2xl bg-secondary  px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-sunset" />
    </label>
  );
}
