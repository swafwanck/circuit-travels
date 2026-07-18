import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Package,
  Tag,
  Plane,
  Hotel,
  Ticket,
  MapPin,
  ClipboardList,
  MessageSquare,
  CreditCard,
  Images,
  LogOut,
  Settings,
  Moon,
  Sun,
} from "lucide-react";
import { useState } from "react";

import { getAdminUser, logout } from "./../../lib/api";

const items = [
  { title: "Dashboard", to: "/admin", icon: LayoutDashboard },
  { title: "Packages", to: "/admin/packages", icon: Package },
  { title: "Deals", to: "/admin/deals", icon: Tag },
  { title: "Visas", to: "/admin/visas", icon: Plane },
  { title: "Hotels", to: "/admin/hotels", icon: Hotel },
  { title: "Activities (UAE)", to: "/admin/activities", icon: Ticket },
  { title: "Destinations", to: "/admin/destinations", icon: MapPin },
  { title: "Gallery", to: "/admin/gallery", icon: Images },
  { title: "Bookings", to: "/admin/bookings", icon: ClipboardList },
  { title: "Payments", to: "/admin/payments", icon: CreditCard },
  { title: "Enquiries", to: "/admin/enquiries", icon: MessageSquare },
];



export function AdminSidebar({
  mobileOpen = false,
  onClose,
}: { mobileOpen?: boolean; onClose?: () => void } = {}) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const user = getAdminUser();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  function handleLogout() {
    logout();
    navigate({ to: "/admin/login" });
  }

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen ? (
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="lg:hidden fixed inset-0 z-40 bg-black/40"
        />
      ) : null}
      <aside
        className={[
          "flex w-64 shrink-0 flex-col bg-white border-r border-[#eceaf5] p-4",
          "fixed inset-y-0 left-0 z-50 transition-transform lg:static lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        ].join(" ")}
      >

      {/* Brand */}
      <Link to="/admin" className="flex items-center gap-2 px-2 py-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#7c5cfc] text-white font-bold">
          C
        </span>
        <span className="text-lg font-bold tracking-tight text-[#1a1730]">
          Circuit<span className="text-[#7c5cfc]">.</span>
        </span>
      </Link>

      {/* Nav */}
      <nav className="mt-6 flex-1 space-y-1">
        {items.map((item) => {
          const active =
            item.to === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={[
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                active
                  ? "bg-[#7c5cfc] text-white shadow-[0_10px_20px_-10px_rgba(124,92,252,0.6)]"
                  : "text-[#5a5670] hover:bg-[#f4f2fb] hover:text-[#1a1730]",
              ].join(" ")}
            >
              <item.icon className="h-4 w-4" />
              <span className="truncate">{item.title}</span>
              {active ? (
                <span className="ml-auto grid h-5 w-5 place-items-center rounded-full bg-white/20 text-[10px]">
                  ›
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      {/* User card */}
      <div className="mt-6 rounded-2xl bg-[#f6f4fc] p-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-[#7c5cfc] text-white text-sm font-bold">
            {(user?.username ?? "A").slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#1a1730]">
              {user?.username ?? "Admin"}
            </p>
            <p className="truncate text-xs text-[#7a7590]">Administrator</p>
          </div>
          <button
            onClick={handleLogout}
            aria-label="Log out"
            className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#5a5670] hover:text-[#7c5cfc]"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Theme + settings */}
      <div className="mt-3 flex items-center gap-2 rounded-full bg-[#f6f4fc] p-1">
        <button
          onClick={() => setTheme("light")}
          className={[
            "flex-1 flex items-center justify-center gap-1 rounded-full py-1.5 text-xs font-medium",
            theme === "light" ? "bg-white text-[#1a1730] shadow-sm" : "text-[#7a7590]",
          ].join(" ")}
        >
          <Sun className="h-3.5 w-3.5" /> Light
        </button>
        <button
          onClick={() => setTheme("dark")}
          className={[
            "flex-1 flex items-center justify-center gap-1 rounded-full py-1.5 text-xs font-medium",
            theme === "dark" ? "bg-[#1a1730] text-white shadow-sm" : "text-[#7a7590]",
          ].join(" ")}
        >
          <Moon className="h-3.5 w-3.5" /> Dark
        </button>
        <button
          aria-label="Settings"
          className="grid h-7 w-7 place-items-center rounded-full text-[#7a7590] hover:text-[#7c5cfc]"
        >
          <Settings className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
    </>
  );

}
