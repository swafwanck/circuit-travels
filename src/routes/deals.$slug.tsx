import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Flame, Clock, MapPin, Shield, Info } from "lucide-react";
import { Header } from "./../components/site/Header";
import { Footer } from "./../components/site/Footer";
import { useDeal } from "./../lib/content";
import type { UIDealFull } from "./../lib/content";
import { useEnquiry } from "./../components/site/EnquiryProvider";

export const Route = createFileRoute("/deals/$slug")({
  head: () => ({
    meta: [
      { title: "Deal — Circuit Travels" },
      { name: "description", content: "Explore deal details, pricing and inclusions with Circuit Travels." },
    ],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center"><p>Deal not found.</p></div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen grid place-items-center"><p>Error: {error.message}</p></div>
  ),
  component: DealDetail,
});



function DealDetail() {
  const { slug } = Route.useParams();
  const { data: deal, isLoading } = useDeal(slug);

  if (isLoading) {
    return <div className="min-h-screen grid place-items-center text-muted-foreground">Loading…</div>;
  }
  if (!deal) {
    return <div className="min-h-screen grid place-items-center"><p>Deal not found.</p></div>;
  }
  return <DealDetailView deal={deal} />;
}

function DealDetailView({ deal }: { deal: UIDealFull }) {
  const { open } = useEnquiry();

  // Category-specific tabs (visa deals mirror visa page, package/hotel/activity deals mirror packages page)
  const isVisa = deal.category === "Visa";
  const isHotel = deal.category === "Hotel";
  const isActivity = deal.category === "Activity";

  const tabs = isVisa
    ? (["overview", "documents", "eligibility", "process", "terms"] as const)
    : isHotel
    ? (["overview", "inclusions", "policies", "terms"] as const)
    : isActivity
    ? (["overview", "packages", "highlights", "meeting", "terms"] as const)
    : (["overview", "inclusions", "itinerary", "terms"] as const);

  type Tab = (typeof tabs)[number];
  const [tab, setTab] = useState<Tab>(tabs[0]);
  

  const cta = isVisa ? "Apply now" : isHotel ? "Book this hotel" : isActivity ? "Book activity" : "Grab this deal";

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="container-page pt-4 sm:pt-6">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden">
          <img src={deal.image} alt={deal.title} className="w-full aspect-[16/9] sm:aspect-[16/7] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/90 via-ocean-deep/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-10 text-white">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="rounded-full bg-sunset-gradient px-3 py-1 text-[10px] font-bold shadow-glow inline-flex items-center gap-1">
                <Flame className="h-3 w-3" /> {deal.discount}
              </span>
              <span className="rounded-full glass-dark px-3 py-1 text-[10px] font-semibold">{deal.category}</span>
              {/* <span className="rounded-full glass-dark px-3 py-1 text-[10px] font-semibold inline-flex items-center gap-1">
                <Clock className="h-3 w-3" /> Till {deal.validTill}
              </span> */}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-tight max-w-3xl">{deal.title}</h1>
          </div>
        </div>
      </section>

      <section className="container-page py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 lg:gap-10">
        <div className="min-w-0">
          {/* Tabs — same visual language as package/visa detail */}
          {/* <div className="flex gap-0.5 border-b border-border overflow-x-auto no-scrollbar">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-3 sm:px-5 py-3 text-xs sm:text-sm font-semibold capitalize transition-colors relative whitespace-nowrap ${
                  tab === t ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "terms" ? "Terms & Conditions" : t === "packages" ? "Select package" : t}
                {tab === t && <span className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-ocean-gradient rounded-full" />}
              </button>
            ))}
          </div>

          <div className="mt-6"> */}
          {/* Tabs — pill-style, animated */}
          <div className="relative rounded-2xl bg-gradient-to-r from-secondary via-secondary/70 to-secondary p-1.5 shadow-inner overflow-x-auto no-scrollbar">
            <div className="flex gap-1 min-w-max">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold capitalize whitespace-nowrap rounded-xl transition-all duration-300 ${tab === t
                    ? "bg-sunset text-white shadow-glow scale-[1.04]"
                    : "text-black hover:text-black hover:bg-white"
                    }`}
                >
                  {t === "terms" ? "Terms & Conditions" : t === "packages" ? "Select package" : t}
                </button>
              ))}
            </div>
          </div>

          <div key={tab} className="mt-6 rounded-3xl bg-gradient-to-br from-secondary/40 via-background to-secondary/30 p-5 sm:p-7 ring-1 ring-border/50 shadow-glass animate-in fade-in slide-in-from-bottom-3 duration-500">
            {tab === "overview" && (
              <p className="text-base sm:text-lg text-black leading-relaxed">{deal.summary}</p>
            )}

            {tab === "highlights" && (
              <ul className="grid sm:grid-cols-2 gap-2">
                {deal.highlights.map((h: string) => (
                  <li key={h} className="flex items-start gap-3 rounded-2xl bg-secondary p-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sunset text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm text-black">{h}</span>
                  </li>
                ))}
              </ul>
            )}

            {tab === "inclusions" && (
              <ul className="grid sm:grid-cols-2 gap-2">
                {deal.highlights.map((h: string) => (
                  <li key={h} className="flex items-start gap-3 rounded-2xl bg-secondary p-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sunset text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm text-black">{h}</span>
                  </li>
                ))}
              </ul>
            )}

            {tab === "documents" && (
              <ul className="space-y-2 text-sm">
                {["Passport valid 6+ months", "Recent passport photo", "Confirmed flight & hotel bookings", "Bank statement (last 3 months)", "Cover letter / employment proof"].map((d) => (
                  <li key={d} className="flex gap-2"><Check className="h-4 w-4 mt-0.5 text-sunset shrink-0" /> {d}</li>
                ))}
              </ul>
            )}

            {tab === "eligibility" && (
              <div className="space-y-4">
                <p className="text-sm text-black">Who can apply for this visa — please review before you book.</p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {[
                    "Applicants holding a valid passport (6+ months validity)",
                    "Travellers with confirmed onward / return tickets",
                    "Genuine tourism, business or transit purpose",
                    "Sufficient funds for the duration of stay",
                    "No prior visa rejections in the last 6 months (recommended)",
                    "Minors must apply with parental consent & birth certificate",
                  ].map((e) => (
                    <li key={e} className="flex items-start gap-3 rounded-2xl bg-secondary p-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sunset text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm text-black">{e}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                  <p className="font-semibold flex items-center gap-2"><Info className="h-4 w-4" /> Please note</p>
                  <p className="mt-1 text-xs">Final approval is at the sole discretion of the issuing authority. Circuit Travels only facilitates the application process.</p>
                </div>
              </div>
            )}

            {tab === "packages" && (
              <div className="space-y-3">
                <p className="text-sm text-black">Pick the option that suits you — instant confirmation on all packages.</p>
                {[
                  { name: "Standard entry", desc: "Shared group · standard transfer · English guide", price: deal.offerPrice, tag: "Most popular" },
                  { name: "Premium experience", desc: "Priority access · welcome drink · premium seating", price: Math.round(deal.offerPrice * 1.35), tag: "Best value" },
                  { name: "Private / VIP", desc: "Private vehicle · dedicated guide · flexible timing", price: Math.round(deal.offerPrice * 2.1), tag: "Luxury" },
                ].map((p) => (
                  <div key={p.name} className="rounded-2xl border border-border bg-card p-4 sm:p-5 hover:shadow-glass transition-shadow">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-display text-base sm:text-lg font-bold text-black">{p.name}</h4>
                          <span className="rounded-full bg-secondary text-primary text-[10px] font-semibold px-2 py-0.5">{p.tag}</span>
                        </div>
                        <p className="mt-1 text-xs sm:text-sm text-black">{p.desc}</p>
                        {/* <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                          <li className="flex items-center gap-1"><Check className="h-3 w-3 text-green-600" /> Instant confirmation</li>
                          <li className="flex items-center gap-1"><Check className="h-3 w-3 text-green-600" /> Free cancel 24h</li>
                          <li className="flex items-center gap-1"><Check className="h-3 w-3 text-green-600" /> Mobile voucher</li>
                        </ul> */}
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-display text-xl sm:text-2xl font-bold text-black leading-none">${p.price}</p>
                        <p className="text-[10px] text-muted-foreground">per person</p>
                        <button
                          onClick={() => open({ variant: "booking", title: `${p.name}: ${deal.title}`, subject: `${deal.title} — ${p.name}`, amount: p.price, currency: "USD", itemType: "deal", itemId: `${deal.slug}:${p.name}` })}
                          className="mt-2 rounded-xl bg-sunset-gradient px-4 py-2 text-xs font-bold text-white shadow-glow hover:scale-105 transition-transform"
                        >
                          Select
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "process" && (
              <ol className="relative border-l-2 border-dashed border-ocean/30 ml-5 pl-8 sm:pl-10 space-y-6">
                {[
                  { t: "Submit documents", d: "Share scans via WhatsApp or upload here." },
                  { t: "Application review", d: "Our visa desk verifies & pre-checks everything." },
                  { t: "Appointment / e-filing", d: "We book your priority slot or file the e-visa." },
                  { t: "Visa in hand", d: "Approved visa delivered to your inbox." },
                ].map((s, i) => (
                  <li key={s.t} className="relative">
                    <span className="absolute -left-[46px] sm:-left-[54px] top-0 grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full bg-sunset text-[11px] font-bold text-white shadow-glow ring-4 ring-background">
                      0{i + 1}
                    </span>
                    <h4 className="font-display text-base text-black sm:text-lg font-bold">{s.t}</h4>
                    <p className="mt-1 text-sm text-black">{s.d}</p>
                  </li>
                ))}
              </ol>

            )}

            {tab === "itinerary" && (
              <div className="space-y-3">
                <p className="text-sm text-black">Sample flow — final schedule confirmed on booking.</p>
                {["Day 1 — Arrival & check-in", "Day 2 — Signature experience day", "Day 3 — Free time / add-on tours", "Day 4 — Departure"].map((s) => (
                  <div key={s} className="rounded-2xl bg-secondary text-black p-4 text-sm">{s}</div>
                ))}
              </div>
            )}

            {tab === "meeting" && (
              <div className="rounded-2xl bg-secondary p-4 flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 text-black shrink-0" />
                <p className="text-sm text-black">Pickup arranged from your hotel across Dubai/Abu Dhabi. Exact time is shared with your confirmation voucher.</p>
              </div>
            )}

            {tab === "policies" && (
              <ul className="space-y-2 text-sm text-black">
                {["Check-in from 3:00 PM · check-out by 12:00 PM", "Government-issued ID required at check-in", "Children under 12 stay free with parents (existing bedding)", "Pets not allowed"].map((p) => (
                  <li key={p} className="flex gap-2 text-black"><Shield className="h-4 w-4 mt-0.5 text-black shrink-0" /> {p}</li>
                ))}
              </ul>
            )}

            {tab === "terms" && (
              <ul className="space-y-2 text-sm text-black">
                {deal.terms.map((t: string) => (
                  <li key={t} className="flex gap-2"><Info className="h-4 w-4 mt-0.5 text-black shrink-0" /> {t}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Sticky booking sidebar — mirrors package detail */}
        {/* Sticky booking sidebar — mirrors package detail */}
        <aside className="lg:sticky lg:top-24 self-start">
          <div className="rounded-3xl bg-card shadow-premium p-5 sm:p-6 border border-border">
            <div className="flex items-end gap-2">
              <p className="font-display text-3xl sm:text-4xl font-bold text-black">
                ${deal.offerPrice}
              </p>
              <p className="text-sm text-black line-through mb-1">
                ${deal.price}
              </p>
            </div>

            <p className="text-xs text-coral font-semibold">
              Save {deal.discount}
            </p>

            <div className="mt-5 space-y-2.5">

              {/* Hide Booking button for Visa Deals */}
              {!isVisa && (
                <button
                  onClick={() =>
                    open({
                      variant: "booking",
                      title: cta,
                      subject: deal.title,
                      amount: deal.offerPrice,
                      currency: "USD",
                      itemType: "deal",
                      itemId: deal.slug,
                    })
                  }
                  className="w-full rounded-2xl bg-sunset-gradient py-3.5 font-semibold text-white shadow-glow hover:scale-[1.02] transition-transform"
                >
                  {cta}
                </button>
              )}

              {/* Enquiry button - shown for all deals including Visa */}
              <button
                onClick={() =>
                  open({
                    title: `Enquire: ${deal.title}`,
                    subject: deal.title,
                  })
                }
                className="w-full rounded-2xl bg-secondary py-3 text-sm font-semibold text-black hover:bg-black hover:text-white transition"
              >
                Send an enquiry
              </button>
            </div>

            <p className="mt-4 text-xs text-muted-foreground text-center">
              Response Within 24 Hours
            </p>
          </div>

          <Link
            to="/deals"
            className="mt-4 block text-center text-sm text-black font-semibold hover:text-sunset"
          >
            ← All deals
          </Link>
        </aside>
      </section>


      <Footer />
    </div>
  );
}
