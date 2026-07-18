import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Loader2, LinkIcon, Copy, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { CrudPage } from "@/components/admin/CrudPage";
import { RESOURCES } from "@/components/admin/resources";
import { api } from "@/lib/api";

export const Route = createFileRoute("/admin/payments")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Payments — Admin" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: PaymentsPage,
});

type LinkResponse = {
  payment_link?: string;
  url?: string;
  reference?: string;
  id?: string;
};

function PaymentsPage() {
  const [loading, setLoading] = useState(false);
  const [link, setLink] = useState<string | null>(null);
  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    amount: "",
    currency: "AED",
    description: "",
  });

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    // Basic client-side validation to prevent bad input reaching the API
    const amount = Number(form.amount);
    if (!form.customer_email || !amount || amount <= 0) {
      toast.error("Enter a valid customer email and amount");
      return;
    }
    setLoading(true);
    setLink(null);
    try {
      // Django backend endpoint that talks to Adyen Payment Links API.
      const data = await api.post<LinkResponse>("/api/payments/adyen/create-link/", {
        customer_name: form.customer_name,
        customer_email: form.customer_email,
        amount,
        currency: form.currency || "AED",
        description: form.description,
      });
      const url = data.payment_link ?? data.url ?? null;
      setLink(url);
      if (url) toast.success("Payment link generated");
      else toast.message("Link created — check the records table");
    } catch (err) {
      toast.error((err as Error).message || "Failed to generate link");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Adyen generate link panel */}
      <section className="rounded-3xl bg-white border border-[#eceaf5] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#7c5cfc]">Adyen Payment Gateway</p>
            <h2 className="mt-1 text-2xl font-bold text-[#1a1730]">Generate a payment link</h2>
            <p className="mt-1 text-sm text-[#7a7590] max-w-lg">
              Create a secure Adyen-hosted payment link, send it to the customer, and
              the booking is auto-marked paid on webhook verification.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" /> PCI-compliant
          </span>
        </div>

        <form onSubmit={generate} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#5a5670]">Customer name</label>
            <input
              value={form.customer_name}
              onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
              maxLength={120}
              className="w-full rounded-xl border border-[#eceaf5] bg-[#f6f5fb] px-3 py-2.5 text-sm outline-none focus:border-[#7c5cfc]"
              placeholder="Alex Kumar"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#5a5670]">
              Customer email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              value={form.customer_email}
              onChange={(e) => setForm({ ...form, customer_email: e.target.value })}
              maxLength={200}
              className="w-full rounded-xl border border-[#eceaf5] bg-[#f6f5fb] px-3 py-2.5 text-sm outline-none focus:border-[#7c5cfc]"
              placeholder="alex@example.com"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#5a5670]">
              Amount <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              required
              min="1"
              step="0.01"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full rounded-xl border border-[#eceaf5] bg-[#f6f5fb] px-3 py-2.5 text-sm outline-none focus:border-[#7c5cfc]"
              placeholder="1250.00"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#5a5670]">Currency</label>
            <select
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
              className="w-full rounded-xl border border-[#eceaf5] bg-[#f6f5fb] px-3 py-2.5 text-sm outline-none focus:border-[#7c5cfc]"
            >
              <option value="AED">AED — UAE Dirham</option>
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
              <option value="GBP">GBP — Pound</option>
              <option value="INR">INR — Rupee</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#5a5670]">Description</label>
            <input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              maxLength={200}
              className="w-full rounded-xl border border-[#eceaf5] bg-[#f6f5fb] px-3 py-2.5 text-sm outline-none focus:border-[#7c5cfc]"
              placeholder="Bali Honeymoon Package — Booking #A1023"
            />
          </div>
          <div className="sm:col-span-2 flex items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full bg-[#7c5cfc] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(124,92,252,0.7)] hover:brightness-110 disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LinkIcon className="h-4 w-4" />}
              Generate Adyen link
            </button>
            {link && (
              <div className="flex flex-1 min-w-0 items-center gap-2 rounded-xl border border-[#eceaf5] bg-[#f6f5fb] px-3 py-2 text-xs">
                <span className="truncate flex-1 text-[#1a1730]">{link}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(link);
                    toast.success("Copied");
                  }}
                  className="grid h-7 w-7 place-items-center rounded-lg bg-white text-[#7c5cfc] hover:bg-[#7c5cfc] hover:text-white"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </form>
      </section>

      {/* Records */}
      <CrudPage resource={RESOURCES.payments} />
    </div>
  );
}
