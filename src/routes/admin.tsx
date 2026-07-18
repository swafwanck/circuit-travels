import { useEffect, useState } from "react";
import { Outlet, createFileRoute, useNavigate, useRouterState, Link } from "@tanstack/react-router";
import { Plus, Menu } from "lucide-react";

import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Toaster } from "@/components/ui/sonner";
import { getToken, getAdminUser } from "@/lib/api";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin Panel" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminLayout,
});

function AdminLayout() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    const check = () => setAuthed(!!getToken());
    check();
    setReady(true);
    window.addEventListener("admin-auth-changed", check);
    window.addEventListener("storage", check);
    return () => {
      window.removeEventListener("admin-auth-changed", check);
      window.removeEventListener("storage", check);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (!authed && pathname !== "/admin/login") {
      navigate({ to: "/admin/login" });
    }
  }, [ready, authed, pathname, navigate]);

  // Close mobile nav on route change
  useEffect(() => { setMobileNav(false); }, [pathname]);

  if (pathname === "/admin/login") {
    return (
      <>
        <Outlet />
        <Toaster />
      </>
    );
  }

  if (!ready || !authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6f5fb]">
        <p className="text-sm text-[#7a7590]">Loading admin…</p>
      </div>
    );
  }

  const user = getAdminUser();
  const firstName = (user?.username ?? "Admin").split(/[\s.@]/)[0];
  const cap = firstName.charAt(0).toUpperCase() + firstName.slice(1);

  // Contextual "New" link based on current section
  const section = pathname.split("/")[2];
  const newTo = section && section !== "" && !["login"].includes(section)
    ? `/admin/${section}`
    : "/admin/packages";

  return (
    <div className="flex min-h-screen w-full bg-[#f6f5fb] text-[#1a1730]">
      <AdminSidebar mobileOpen={mobileNav} onClose={() => setMobileNav(false)} />
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-20 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-b border-[#eceaf5] bg-[#f6f5fb]/90 backdrop-blur px-3 sm:px-6 lg:px-8 py-3 sm:py-4">
          <button
            onClick={() => setMobileNav(true)}
            aria-label="Open menu"
            className="lg:hidden grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white border border-[#eceaf5]"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <h2 className="truncate text-sm sm:text-lg font-bold">Welcome back, {cap}!</h2>
            <p className="hidden sm:block truncate text-xs text-[#7a7590]">
              Here's what's happening across your travel operations today.
            </p>
          </div>
          <Link
            to={newTo as "/admin/packages"}
            aria-label="Create new"
            className="inline-flex items-center gap-2 rounded-full bg-[#7c5cfc] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(124,92,252,0.7)] hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Create new</span>
          </Link>
        </header>
        <main className="flex-1 overflow-x-hidden p-3 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <Toaster />
    </div>
  );
}

