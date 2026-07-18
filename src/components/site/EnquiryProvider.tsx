import { AnimatePresence, motion } from "framer-motion";
import { X, Send, Sparkles } from "lucide-react";
import { createContext, useContext, useState, type ReactNode } from "react";

import { API_BASE_URL } from "./../../lib/api";

const WA_NUMBER = "919000000000"; // TODO: replace with real WhatsApp number

// TODO: replace with your Google Form details.
// 1. Create a Google Form with fields: First name, Last name, Email, Phone, Message, Subject.
// 2. Open the pre-filled link, copy each field's `entry.XXXXXXXX` id below.
// 3. Replace GOOGLE_FORM_ID with the id in the form's edit URL.
const GOOGLE_FORM_ID = "REPLACE_WITH_GOOGLE_FORM_ID";
const GOOGLE_FORM_ENTRIES = {
  firstName: "entry.1111111111",
  lastName: "entry.2222222222",
  email: "entry.3333333333",
  phone: "entry.4444444444",
  message: "entry.5555555555",
  subject: "entry.6666666666",
};

export type EnquiryChannel = "whatsapp" | "google_form" | "email";
export type EnquiryContext = {
  title?: string;
  subtitle?: string;
  channel?: EnquiryChannel; // "whatsapp" only for visa; everything else goes to Google Form
  subject?: string;
  variant?: "enquiry" | "booking";
  // Booking-only fields — when variant === "booking" and amount is provided,
  // the form submits to Django which creates a booking record + Adyen payment link.
  amount?: number;
  currency?: string;
  itemType?: "package" | "deal" | "activity" | "hotel";
  itemId?: string;
};

type Ctx = { open: (opts?: EnquiryContext) => void };
const EnquiryCtx = createContext<Ctx>({ open: () => {} });

export const useEnquiry = () => useContext(EnquiryCtx);

async function submitToDjango(payload: Record<string, unknown>) {
  try {
    await fetch(`${API_BASE_URL}/api/enquiries/`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // Silent — Django may not be reachable in preview. The Google Form / WhatsApp path still runs.
  }
}

async function submitToGoogleForm(payload: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  subject: string;
}) {
  try {
    const body = new URLSearchParams();
    body.append(GOOGLE_FORM_ENTRIES.firstName, payload.firstName);
    body.append(GOOGLE_FORM_ENTRIES.lastName, payload.lastName);
    body.append(GOOGLE_FORM_ENTRIES.email, payload.email);
    body.append(GOOGLE_FORM_ENTRIES.phone, payload.phone);
    body.append(GOOGLE_FORM_ENTRIES.message, payload.message);
    body.append(GOOGLE_FORM_ENTRIES.subject, payload.subject);
    await fetch(
      `https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/formResponse`,
      { method: "POST", mode: "no-cors", body },
    );
  } catch {
    // Google Forms with no-cors returns opaque — best-effort.
  }
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [opts, setOpts] = useState<EnquiryContext>({});
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const open = (o?: EnquiryContext) => { setOpts(o ?? {}); setVisible(true); };
  const close = () => setVisible(false);

  const isBookingWithPayment =
    opts.variant === "booking" && typeof opts.amount === "number" && opts.amount > 0;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    const label = opts.variant === "booking" ? "Booking Request" : "Enquiry";
    const subject = opts.subject ?? label;
    const channel: EnquiryChannel = opts.channel ?? "google_form";

    // ---------- Booking with payment: create booking + Adyen link, then redirect ----------
    if (isBookingWithPayment) {
      try {
        const bookingRes = await fetch(`${API_BASE_URL}/api/bookings/`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            customer_name: `${form.firstName} ${form.lastName}`.trim(),
            customer_email: form.email,
            customer_phone: form.phone,
            item_type: opts.itemType,
            item_id: opts.itemId,
            amount: opts.amount,
            currency: opts.currency ?? "AED",
            notes: form.message,
            status: "pending",
            subject,
          }),
        });
        const booking = await bookingRes.json().catch(() => ({}));

        const payRes = await fetch(`${API_BASE_URL}/api/payments/adyen/create-link/`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            booking_id: booking?.id,
            reference: booking?.reference ?? subject,
            customer_name: `${form.firstName} ${form.lastName}`.trim(),
            customer_email: form.email,
            amount: opts.amount,
            currency: opts.currency ?? "AED",
            description: subject,
          }),
        });
        const pay = await payRes.json().catch(() => ({}));

        setSubmitting(false);
        setForm({ firstName: "", lastName: "", email: "", phone: "", message: "" });
        close();

        const link = pay?.payment_link ?? pay?.url ?? pay?.link;
        if (link) {
          window.location.href = link;
        } else {
          alert("Booking saved. We'll email your payment link shortly.");
        }
      } catch {
        setSubmitting(false);
        alert("We couldn't reach the payment service. Please try again or contact us.");
      }
      return;
    }

    // ---------- Enquiry / non-payment booking: Django + WhatsApp/Google Form ----------
    const payload = {
      first_name: form.firstName,
      last_name: form.lastName,
      email: form.email,
      phone: form.phone,
      message: form.message,
      subject,
      channel,
      variant: opts.variant ?? "enquiry",
    };

    await submitToDjango(payload);

    if (channel === "whatsapp") {
      const lines = [
        `Circuit Travels — ${label}`,
        `Subject: ${subject}`,
        `Name: ${form.firstName} ${form.lastName}`.trim(),
        `Email: ${form.email}`,
        `Phone: ${form.phone}`,
        form.message ? `Message: ${form.message}` : null,
      ].filter(Boolean).join("\n");
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines)}`, "_blank");
    } else {
      await submitToGoogleForm({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone,
        message: form.message,
        subject,
      });
    }

    setSubmitting(false);
    setForm({ firstName: "", lastName: "", email: "", phone: "", message: "" });
    close();
  };

  return (
    <EnquiryCtx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] grid place-items-center bg-ocean-deep/70 backdrop-blur-sm p-3 sm:p-4"
            onClick={close}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-card shadow-premium max-h-[92vh] overflow-y-auto no-scrollbar"
            >
              <div className="relative bg-hero p-5 sm:p-7 text-black overflow-hidden">
                <div className="absolute -top-20 -right-16 h-56 w-56 rounded-full bg-sunset/40 blur-3xl animate-blob" />
                <button onClick={close} aria-label="Close" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full glass hover:scale-105 transition">
                  <X className="h-4 w-4" />
                </button>
                <span className="relative inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                  <Sparkles className="h-3 w-3" /> {opts.variant === "booking" ? "Book Now" : "Get in Touch"}
                </span>
                <h3 className="relative mt-3 font-display text-2xl sm:text-3xl font-bold text-black leading-tight">
                  {opts.title ?? "Plan your trip with us"}
                </h3>
                <p className="relative mt-1.5 text-xs sm:text-sm text-black">
                  {opts.subtitle ?? "Share your details — we'll reply within 24 hours."}
                </p>
              </div>

              <form onSubmit={submit} className="p-5 sm:p-7 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input required maxLength={80} value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="First name" className="rounded-xl bg-secondary/60 px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-sunset" />
                  <input maxLength={80} value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Last name" className="rounded-xl bg-secondary/60 px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-sunset" />
                  <input required type="email" maxLength={120} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="rounded-xl bg-secondary/60 px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-sunset" />
                  <input required maxLength={40} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="rounded-xl bg-secondary/60 px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-sunset" />
                  <textarea maxLength={1000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Additional message (optional)" rows={3} className="sm:col-span-2 rounded-xl bg-secondary/60 px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-sunset resize-none" />
                </div>
                <button type="submit" disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-sunset-gradient px-6 py-3.5 font-semibold text-white shadow-glow hover:scale-[1.02] transition-transform disabled:opacity-70">
                  {submitting
                    ? (isBookingWithPayment ? "Redirecting to payment…" : "Sending…")
                    : isBookingWithPayment
                      ? (<>Pay {opts.currency ?? "AED"} {opts.amount} <Send className="h-4 w-4" /></>)
                      : (<>Send enquiry <Send className="h-4 w-4" /></>)}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </EnquiryCtx.Provider>
  );
}
