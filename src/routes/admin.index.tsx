import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Package,
  Tag,
  Plane,
  Hotel,
  Ticket,
  ClipboardList,
  MessageSquare,
  MapPin,
  TrendingUp,
  ArrowUpRight,
  Activity,
} from "lucide-react";

import { listAll } from "@/lib/api";
import { RESOURCES } from "@/components/admin/resources";

export const Route = createFileRoute("/admin/")({
  ssr: false,
  component: AdminDashboard,
});

type StatCard = {
  key: string;
  label: string;
  icon: typeof Package;
  to: "/admin/packages" | "/admin/deals" | "/admin/visas" | "/admin/hotels" | "/admin/activities" | "/admin/destinations" | "/admin/bookings" | "/admin/enquiries";
  accent: string; // background chip color
  bars: number[]; // sparkline values 0..1
};

const cards: StatCard[] = [
  { key: "bookings", label: "This month bookings", icon: ClipboardList, to: "/admin/bookings", accent: "#7c5cfc", bars: [0.4, 0.5, 0.35, 0.7, 0.55, 0.8, 0.9] },
  { key: "enquiries", label: "New enquiries", icon: MessageSquare, to: "/admin/enquiries", accent: "#ffb648", bars: [0.6, 0.4, 0.7, 0.5, 0.8, 0.6, 0.75] },
  { key: "packages", label: "Live packages", icon: Package, to: "/admin/packages", accent: "#1a1730", bars: [0.3, 0.5, 0.6, 0.55, 0.7, 0.85, 0.9] },
];

const gridCards: StatCard[] = [
  { key: "deals", label: "Deals", icon: Tag, to: "/admin/deals", accent: "#f472b6", bars: [] },
  { key: "visas", label: "Visas", icon: Plane, to: "/admin/visas", accent: "#38bdf8", bars: [] },
  { key: "hotels", label: "Hotels", icon: Hotel, to: "/admin/hotels", accent: "#34d399", bars: [] },
  { key: "activities", label: "Activities", icon: Ticket, to: "/admin/activities", accent: "#fb923c", bars: [] },
  { key: "destinations", label: "Destinations", icon: MapPin, to: "/admin/destinations", accent: "#a78bfa", bars: [] },
];

function useCount(key: string) {
  const res = RESOURCES[key];
  return useQuery({
    queryKey: ["admin", key, "count"],
    queryFn: () => listAll<Record<string, unknown>>(res.path),
    retry: false,
  });
}

function CountText({ resourceKey }: { resourceKey: string }) {
  const { data, isLoading, error } = useCount(resourceKey);
  if (isLoading) return <span className="text-[#7a7590]">…</span>;
  if (error) return <span className="text-xs text-red-500">offline</span>;
  return <>{data?.length ?? 0}</>;
}

function Sparkline({ values, color }: { values: number[]; color: string }) {
  return (
    <div className="flex items-end gap-1 h-10">
      {values.map((v, i) => (
        <span
          key={i}
          className="w-1.5 rounded-full"
          style={{ height: `${Math.max(15, v * 100)}%`, background: color, opacity: 0.35 + v * 0.65 }}
        />
      ))}
    </div>
  );
}

function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Hero row */}
      <div className="grid gap-5 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.key}
            to={c.to}
            className="group rounded-3xl bg-white p-6 border border-[#eceaf5] hover:shadow-[0_20px_40px_-25px_rgba(26,23,48,0.35)] transition"
          >
            <div className="flex items-center justify-between">
              <span
                className="grid h-11 w-11 place-items-center rounded-2xl text-white"
                style={{ background: c.accent }}
              >
                <c.icon className="h-5 w-5" />
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#f4f2fb] px-2 py-1 text-[11px] font-semibold text-[#7c5cfc]">
                <TrendingUp className="h-3 w-3" /> +12%
              </span>
            </div>
            <p className="mt-5 text-xs uppercase tracking-wider text-[#7a7590]">{c.label}</p>
            <div className="mt-1 flex items-end justify-between gap-3">
              <p className="text-3xl font-bold tracking-tight text-[#1a1730]">
                <CountText resourceKey={c.key} />
              </p>
              <Sparkline values={c.bars} color={c.accent} />
            </div>
          </Link>
        ))}
      </div>

      {/* Secondary tiles + activity */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl bg-white p-6 border border-[#eceaf5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#7a7590]">Catalogue</p>
              <h3 className="text-lg font-bold text-[#1a1730]">Content overview</h3>
            </div>
            <Link to="/admin/packages" className="inline-flex items-center gap-1 text-sm font-semibold text-[#7c5cfc]">
              View more <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {gridCards.map((c) => (
              <Link
                key={c.key}
                to={c.to}
                className="group flex items-center gap-4 rounded-2xl border border-[#eceaf5] bg-[#faf9fe] p-4 hover:bg-white hover:shadow-sm transition"
              >
                <span
                  className="grid h-10 w-10 place-items-center rounded-xl text-white"
                  style={{ background: c.accent }}
                >
                  <c.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#1a1730]">{c.label}</p>
                  <p className="text-xs text-[#7a7590]">
                    <CountText resourceKey={c.key} /> records
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#7a7590] group-hover:text-[#7c5cfc]" />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-[#1a1730] p-6 text-white flex flex-col">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#7c5cfc]" />
            <p className="text-xs uppercase tracking-wider text-white/70">Live activity</p>
          </div>
          <h3 className="mt-2 text-2xl font-bold leading-tight">
            Your travel desk in one calm view.
          </h3>
          <p className="mt-2 text-sm text-white/60">
            Manage packages, deals, hotels, visas and enquiries with a single
            source of truth — connected to your Django API.
          </p>
          <div className="mt-auto pt-6">
            <Link
              to="/admin/bookings"
              className="inline-flex items-center gap-2 rounded-full bg-[#7c5cfc] px-4 py-2 text-sm font-semibold shadow-[0_10px_20px_-10px_rgba(124,92,252,0.9)] hover:brightness-110"
            >
              Open bookings <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
