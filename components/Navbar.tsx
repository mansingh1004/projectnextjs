"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Search,
  Menu,
  X,
  ChevronDown,
  MapPin,
  Plane,
  ArrowRight,
} from "lucide-react";
import { NAV_LINKS, DESTINATIONS_MENU } from "@/lib/data";
import { useBooking } from "@/components/BookingProvider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDestOpen, setMobileDestOpen] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileDestOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-[var(--shadow-soft)] py-2" : "bg-transparent py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-[var(--shadow-glow)]">
            <Compass className="h-5 w-5" />
          </span>
          <span
            className={`text-xl font-extrabold tracking-tight ${
              scrolled ? "text-primary" : "text-white"
            }`}
          >
            Voyage<span className="text-accent">Travel</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) =>
            link.hasDropdown ? (
              <li
                key={link.href}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setDropdownOpen(false);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setDropdownOpen(false);
                }}
              >
                <Link
                  href={link.href}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  onFocus={() => setDropdownOpen(true)}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                    scrolled
                      ? "text-foreground/80 hover:bg-primary-50 hover:text-primary"
                      : "text-white/90 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                {/* Dropdown panel */}
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 12, scale: 0.97 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4"
                    >
                      <div className="overflow-hidden rounded-[24px] bg-white shadow-[var(--shadow-card-hover)] ring-1 ring-primary/10">
                        <div className="grid grid-cols-2 gap-2 p-6">
                          {/* India column */}
                          <div>
                            <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-primary">
                              <MapPin className="h-4 w-4 text-accent" />
                              India
                            </p>
                            <ul className="space-y-1">
                              {DESTINATIONS_MENU.india.map((item) => (
                                <li key={item.label}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setDropdownOpen(false)}
                                    className="group/item block rounded-xl px-3 py-2 transition-colors duration-200 hover:bg-primary-50"
                                  >
                                    <span className="flex items-center gap-1.5 text-sm font-bold text-foreground transition-colors group-hover/item:text-primary">
                                      {item.label}
                                      <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                                    </span>
                                    <span className="text-xs text-foreground/70">
                                      {item.description}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* International column */}
                          <div>
                            <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-primary">
                              <Plane className="h-4 w-4 text-accent" />
                              International
                            </p>
                            <ul className="space-y-1">
                              {DESTINATIONS_MENU.international.map((item) => (
                                <li key={item.label}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setDropdownOpen(false)}
                                    className="group/item block rounded-xl px-3 py-2 transition-colors duration-200 hover:bg-primary-50"
                                  >
                                    <span className="flex items-center gap-1.5 text-sm font-bold text-foreground transition-colors group-hover/item:text-primary">
                                      {item.label}
                                      <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                                    </span>
                                    <span className="text-xs text-foreground/70">
                                      {item.description}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Panel footer */}
                        <Link
                          href="/#destinations"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
                        >
                          View All Destinations
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                    scrolled
                      ? "text-foreground/80 hover:bg-primary-50 hover:text-primary"
                      : "text-white/90 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            aria-label="Search"
            className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-200 hover:scale-110 ${
              scrolled
                ? "bg-primary-50 text-primary hover:bg-primary-100"
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            <Search className="h-4.5 w-4.5" />
          </button>
          <button
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:scale-105 ${
              scrolled
                ? "text-primary hover:bg-primary-50"
                : "text-white hover:bg-white/15"
            }`}
          >
            Login
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openBooking()}
            className="rounded-full bg-gradient-to-r from-accent to-accent-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-accent/30 transition-shadow hover:shadow-xl hover:shadow-accent/40"
          >
            Book Now
          </motion.button>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
          className={`grid h-10 w-10 place-items-center rounded-xl lg:hidden ${
            scrolled ? "bg-primary-50 text-primary" : "bg-white/15 text-white"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-4 mt-3 overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-card)] ring-1 ring-primary/10 lg:hidden"
          >
            <ul className="flex max-h-[75dvh] flex-col gap-1 overflow-y-auto p-4">
              {NAV_LINKS.map((link) =>
                link.hasDropdown ? (
                  <li key={link.href}>
                    {/* Destinations accordion */}
                    <button
                      onClick={() => setMobileDestOpen((v) => !v)}
                      aria-expanded={mobileDestOpen}
                      className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-foreground/80 transition-colors hover:bg-primary-50 hover:text-primary"
                    >
                      {link.label}
                      <ChevronDown
                        className={`h-4.5 w-4.5 transition-transform duration-300 ${
                          mobileDestOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileDestOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-1 space-y-3 rounded-2xl bg-primary-50/60 p-4">
                            <div>
                              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-primary">
                                <MapPin className="h-3.5 w-3.5 text-accent" />
                                India
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {DESTINATIONS_MENU.india.map((item) => (
                                  <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={closeMobile}
                                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-foreground/70 ring-1 ring-primary/10 transition-colors hover:bg-primary hover:text-white"
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                            <div>
                              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-primary">
                                <Plane className="h-3.5 w-3.5 text-accent" />
                                International
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {DESTINATIONS_MENU.international.map((item) => (
                                  <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={closeMobile}
                                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-foreground/70 ring-1 ring-primary/10 transition-colors hover:bg-primary hover:text-white"
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMobile}
                      className="block rounded-2xl px-4 py-3 text-sm font-semibold text-foreground/80 transition-colors hover:bg-primary-50 hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
              <li className="mt-2 flex gap-3 px-2 pb-2">
                <button className="flex-1 rounded-full border border-primary/20 px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-50">
                  Login
                </button>
                <button
                  onClick={() => {
                    closeMobile();
                    openBooking();
                  }}
                  className="flex-1 rounded-full bg-gradient-to-r from-accent to-accent-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-accent/30"
                >
                  Book Now
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
