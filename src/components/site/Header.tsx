import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { useEnquiry } from "./EnquiryProvider";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/packages", label: "Packages" },
  { to: "/deals", label: "Deals" },
  { to: "/activities-uae", label: "UAE Activities" },
  { to: "/visa", label: "Visa" },
  { to: "/hotels", label: "Hotels" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { open: openEnquiry } = useEnquiry();

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 glass shadow-glass">
        <div className="container-page flex h-16 items-center justify-between md:h-20 gap-3">
          <Logo />

          <nav className="hidden md:flex items-center gap-0.5 flex-1 justify-center min-w-0">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="px-2 lg:px-3 py-2 text-[13px] lg:text-sm font-medium text-foreground/80 rounded-full transition-all hover:text-primary hover:bg-secondary whitespace-nowrap"
                activeProps={{ className: "px-2 lg:px-3 py-2 text-[13px] lg:text-sm font-semibold rounded-full bg-secondary text-primary whitespace-nowrap" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              onClick={() => openEnquiry({ title: "Plan my trip", subtitle: "Tell us where you want to go — we'll craft it." })}
              className="rounded-full bg-sunset-gradient px-4 lg:px-5 py-2.5 text-xs lg:text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105 whitespace-nowrap"
            >
              Plan My Trip
            </button>
          </div>

          {/* Animated hamburger — mobile only */}
          <button
            className="md:hidden relative grid h-11 w-11 place-items-center rounded-2xl bg-secondary shrink-0 group"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute left-0 h-0.5 w-6 rounded-full bg-ocean-deep transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-1/2 -translate-y-1/2 h-0.5 rounded-full bg-ocean-deep transition-all duration-300 ${open ? "w-0 opacity-0" : "w-6 opacity-100"}`}
              />
              <span
                className={`absolute left-0 h-0.5 rounded-full bg-ocean-deep transition-all duration-300 ${open ? "top-1/2 w-6 -translate-y-1/2 -rotate-45" : "bottom-0 w-4"}`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Side drawer — mobile + tablet */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[80] bg-ocean-deep/50 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="fixed top-0 right-0 z-[90] h-full w-[85%] max-w-sm bg-background shadow-premium md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <Logo />
              </div>
              <nav className="flex-1 overflow-y-auto no-scrollbar px-4 py-5 flex flex-col gap-1">
                {nav.map((n, idx) => (
                  <motion.div
                    key={n.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.04 }}
                  >
                    <Link
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className="block px-4 py-3.5 rounded-2xl text-base font-medium hover:bg-secondary transition-colors"
                      activeProps={{ className: "block px-4 py-3.5 rounded-2xl text-base font-semibold bg-secondary text-primary" }}
                      activeOptions={{ exact: n.to === "/" }}
                    >
                      {n.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="p-5 border-t border-border">
                <button
                  onClick={() => { setOpen(false); openEnquiry({ title: "Plan my trip" }); }}
                  className="w-full rounded-full bg-sunset-gradient px-5 py-3.5 text-sm font-semibold text-white shadow-glow"
                >
                  Plan My Trip
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
