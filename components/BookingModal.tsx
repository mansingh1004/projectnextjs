"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  User,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Users,
  MessageSquare,
  Plane,
  CheckCircle2,
  Package,
} from "lucide-react";
import { DESTINATIONS } from "@/lib/data";

interface BookingModalProps {
  open: boolean;
  packageName?: string;
  onClose: () => void;
}

const inputWrap =
  "flex items-center gap-3 rounded-2xl bg-primary-50/60 px-4 py-3 ring-1 ring-primary/10 transition-all duration-200 focus-within:bg-white focus-within:ring-2 focus-within:ring-secondary";
const inputBase =
  "w-full bg-transparent text-sm font-semibold text-foreground outline-none placeholder:font-normal placeholder:text-foreground/60";
const labelBase =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-foreground/70";

export default function BookingModal({
  open,
  packageName,
  onClose,
}: BookingModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Lock body scroll, trap focus, close on Escape, restore focus on close
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const panel = panelRef.current;
        if (!panel) return;
        const focusables = panel.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !panel.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !panel.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => nameRef.current?.focus(), 350);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  // Reset the success state at the moment of reopening (render-time state
  // adjustment) so the success screen stays visible during the exit
  // animation but a reopened modal always starts at the form.
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setSubmitted(false);
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-primary-900/60 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Book your trip"
        >
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            ref={panelRef}
            className="relative flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[24px] bg-white shadow-2xl sm:rounded-[24px]"
          >
            {/* Header */}
            <div className="relative shrink-0 overflow-hidden bg-gradient-to-r from-primary via-primary-600 to-secondary-600 px-6 py-5 text-white sm:px-8">
              <motion.span
                aria-hidden
                animate={{ x: [0, 8, 0], y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-2 -top-2 text-white/15"
              >
                <Plane className="h-20 w-20" />
              </motion.span>
              <h2 className="relative text-xl font-extrabold tracking-tight sm:text-2xl">
                Book Your Adventure
              </h2>
              <p className="relative mt-1 text-sm text-white/80">
                Fill in your details — our travel expert will call you back.
              </p>
              <button
                aria-label="Close booking form"
                onClick={onClose}
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white transition-all duration-200 hover:rotate-90 hover:bg-white/25"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                    className="grid h-20 w-20 place-items-center rounded-full bg-secondary-50"
                  >
                    <CheckCircle2 className="h-11 w-11 text-secondary-500" />
                  </motion.span>
                  <h3 className="mt-5 text-xl font-extrabold text-foreground">
                    Request Received!
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-foreground/60">
                    Thank you for choosing Voyage Travel. Our expert will contact
                    you within 24 hours to plan your perfect trip.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-8 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-transform hover:scale-105"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {packageName && (
                    <div className="flex items-center gap-2 rounded-2xl bg-accent-50 px-4 py-3 text-sm font-bold text-accent-600 ring-1 ring-accent/20">
                      <Package className="h-4.5 w-4.5 shrink-0" />
                      Selected package: {packageName}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className={labelBase}>
                        Full Name *
                      </label>
                      <div className={inputWrap}>
                        <User className="h-4.5 w-4.5 shrink-0 text-secondary" />
                        <input
                          ref={nameRef}
                          id="bk-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          className={inputBase}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="bk-phone" className={labelBase}>
                        Phone Number *
                      </label>
                      <div className={inputWrap}>
                        <Phone className="h-4.5 w-4.5 shrink-0 text-secondary" />
                        <input
                          id="bk-phone"
                          name="phone"
                          type="tel"
                          required
                          pattern="[0-9+\-\s]{10,15}"
                          title="Enter a valid phone number (10-15 digits)"
                          placeholder="+91 98765 43210"
                          className={inputBase}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bk-email" className={labelBase}>
                      Email Address
                    </label>
                    <div className={inputWrap}>
                      <Mail className="h-4.5 w-4.5 shrink-0 text-secondary" />
                      <input
                        id="bk-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-destination" className={labelBase}>
                        Destination *
                      </label>
                      <div className={inputWrap}>
                        <MapPin className="h-4.5 w-4.5 shrink-0 text-secondary" />
                        <select
                          id="bk-destination"
                          name="destination"
                          required
                          defaultValue=""
                          className={inputBase}
                        >
                          <option value="" disabled>
                            Choose destination
                          </option>
                          {DESTINATIONS.map((d) => (
                            <option key={d.id} value={d.name}>
                              {d.name}
                            </option>
                          ))}
                          <option value="other">Other / Not sure yet</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="bk-date" className={labelBase}>
                        Travel Date
                      </label>
                      <div className={inputWrap}>
                        <CalendarDays className="h-4.5 w-4.5 shrink-0 text-secondary" />
                        <input
                          id="bk-date"
                          name="date"
                          type="date"
                          className={inputBase}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bk-guests" className={labelBase}>
                      Guests
                    </label>
                    <div className={inputWrap}>
                      <Users className="h-4.5 w-4.5 shrink-0 text-secondary" />
                      <select
                        id="bk-guests"
                        name="guests"
                        defaultValue="2"
                        className={inputBase}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                        <option value="9+">9+ (Group)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bk-message" className={labelBase}>
                      Special Requests
                    </label>
                    <div className={`${inputWrap} items-start`}>
                      <MessageSquare className="mt-0.5 h-4.5 w-4.5 shrink-0 text-secondary" />
                      <textarea
                        id="bk-message"
                        name="message"
                        rows={3}
                        placeholder="Honeymoon setup, veg meals, wheelchair access..."
                        className={`${inputBase} resize-none`}
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-500 py-3.5 text-base font-bold text-white shadow-lg shadow-accent/30 transition-shadow hover:shadow-xl hover:shadow-accent/40"
                  >
                    <Plane className="h-5 w-5" />
                    Confirm Booking Request
                  </motion.button>
                  <p className="text-center text-xs text-foreground/70">
                    No payment needed now — we&apos;ll confirm availability first.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
