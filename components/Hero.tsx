"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, CalendarDays, Users, Search, Sparkles, ChevronDown } from "lucide-react";

const heroText = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const searchFields = [
  {
    id: "destination",
    label: "Destination",
    icon: MapPin,
    input: (
      <input
        type="text"
        placeholder="Where to next?"
        className="w-full bg-transparent text-sm font-semibold text-foreground outline-none placeholder:font-normal placeholder:text-foreground/40"
      />
    ),
  },
  {
    id: "checkin",
    label: "Check-in",
    icon: CalendarDays,
    input: (
      <input
        type="date"
        className="w-full bg-transparent text-sm font-semibold text-foreground outline-none"
      />
    ),
  },
  {
    id: "checkout",
    label: "Check-out",
    icon: CalendarDays,
    input: (
      <input
        type="date"
        className="w-full bg-transparent text-sm font-semibold text-foreground outline-none"
      />
    ),
  },
  {
    id: "guests",
    label: "Guests",
    icon: Users,
    input: (
      <select
        defaultValue="2"
        className="w-full bg-transparent text-sm font-semibold text-foreground outline-none"
      >
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <option key={n} value={n}>
            {n} {n === 1 ? "Guest" : "Guests"}
          </option>
        ))}
      </select>
    ),
  },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background */}
      <Image
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&auto=format&fit=crop"
        alt="Tropical beach at golden hour"
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-900/75 via-primary-900/45 to-primary-900/85" />

      {/* Floating decorative orbs */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -24, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[8%] top-[22%] hidden h-24 w-24 rounded-full bg-secondary/30 blur-2xl md:block"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 28, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute right-[10%] top-[30%] hidden h-32 w-32 rounded-full bg-accent/30 blur-2xl md:block"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-20 pt-32 text-center sm:px-6">
        <motion.div
          custom={0}
          variants={heroText}
          initial="hidden"
          animate="visible"
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full glass-dark px-5 py-2 text-sm font-medium text-white"
        >
          <Sparkles className="h-4 w-4 text-accent" />
          Premium Travel Experiences Since 2016
        </motion.div>

        <motion.h1
          custom={1}
          variants={heroText}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Discover Your{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-secondary via-secondary-300 to-accent bg-clip-text text-transparent">
              Dream
            </span>
          </span>{" "}
          Destination
        </motion.h1>

        <motion.p
          custom={2}
          variants={heroText}
          initial="hidden"
          animate="visible"
          className="mx-auto mt-6 max-w-2xl text-base font-light text-white/85 sm:text-lg lg:text-xl"
        >
          Explore the world&apos;s most beautiful places with unforgettable travel
          experiences.
        </motion.p>

        {/* Search box */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass mx-auto mt-12 max-w-5xl rounded-[24px] p-4 shadow-[var(--shadow-card-hover)] sm:p-5"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto]">
            {searchFields.map((field) => (
              <div
                key={field.id}
                className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 text-left ring-1 ring-primary/10 transition-all duration-200 focus-within:ring-2 focus-within:ring-secondary hover:bg-white"
              >
                <field.icon className="h-5 w-5 shrink-0 text-secondary" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/50">
                    {field.label}
                  </p>
                  {field.input}
                </div>
              </div>
            ))}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-secondary px-8 py-4 font-bold text-white shadow-[var(--shadow-glow)] transition-shadow hover:shadow-xl sm:col-span-2 lg:col-span-1"
            >
              <Search className="h-5 w-5" />
              Search
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#categories"
        aria-label="Scroll down"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
      >
        <ChevronDown className="h-8 w-8" />
      </motion.a>
    </section>
  );
}
