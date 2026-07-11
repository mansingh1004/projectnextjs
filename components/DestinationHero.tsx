"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star,
  Clock,
  Sun,
  ChevronRight,
  Home,
  MapPin,
  Plane,
  ArrowRight,
} from "lucide-react";
import type { DestinationDetail } from "@/types";
import { formatINR } from "@/lib/data";
import { useBooking } from "@/components/BookingProvider";

const rise = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function DestinationHero({
  destination,
}: {
  destination: DestinationDetail;
}) {
  const { openBooking } = useBooking();

  const facts = [
    {
      icon: Star,
      label: "Rating",
      value: `${destination.rating} / 5`,
    },
    {
      icon: Clock,
      label: "Ideal Duration",
      value: destination.idealDuration,
    },
    {
      icon: Sun,
      label: "Best Time",
      value: destination.bestTime,
    },
  ];

  return (
    <section className="relative flex min-h-[75vh] items-end overflow-hidden pb-14 pt-36 sm:min-h-[80vh]">
      <Image
        src={destination.heroImage}
        alt={`${destination.name} — ${destination.tagline}`}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/40 to-primary-900/50" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.nav
          custom={0}
          variants={rise}
          initial="hidden"
          animate="visible"
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-white/70"
        >
          <Link href="/" className="flex items-center gap-1 transition-colors hover:text-white">
            <Home className="h-3.5 w-3.5" />
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/#destinations" className="transition-colors hover:text-white">
            Destinations
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-white">{destination.name}</span>
        </motion.nav>

        <motion.span
          custom={1}
          variants={rise}
          initial="hidden"
          animate="visible"
          className="glass-dark mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white"
        >
          {destination.region === "India" ? (
            <MapPin className="h-3.5 w-3.5 text-accent" />
          ) : (
            <Plane className="h-3.5 w-3.5 text-accent" />
          )}
          {destination.region}
        </motion.span>

        <motion.h1
          custom={2}
          variants={rise}
          initial="hidden"
          animate="visible"
          className="max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl"
        >
          {destination.name}
        </motion.h1>

        <motion.p
          custom={3}
          variants={rise}
          initial="hidden"
          animate="visible"
          className="mt-3 max-w-2xl text-base text-white/85 sm:text-xl"
        >
          {destination.tagline}
        </motion.p>

        {/* Facts + actions */}
        <motion.div
          custom={4}
          variants={rise}
          initial="hidden"
          animate="visible"
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          {facts.map((fact) => (
            <span
              key={fact.label}
              className="glass-dark flex items-center gap-2.5 rounded-2xl px-4 py-2.5"
            >
              <fact.icon className="h-4.5 w-4.5 text-accent" />
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-white/60">
                  {fact.label}
                </span>
                <span className="block text-sm font-bold text-white">{fact.value}</span>
              </span>
            </span>
          ))}
          <span className="glass-dark flex items-center gap-2.5 rounded-2xl px-4 py-2.5">
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-white/60">
                Starting From
              </span>
              <span className="block text-sm font-extrabold text-secondary-300">
                {formatINR(destination.startingPrice)}
                <span className="font-medium text-white/70"> / person</span>
              </span>
            </span>
          </span>
        </motion.div>

        <motion.div
          custom={5}
          variants={rise}
          initial="hidden"
          animate="visible"
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => openBooking(`${destination.name} Trip`)}
            className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-500 px-8 py-3.5 text-sm font-bold text-white shadow-xl shadow-accent/30"
          >
            Book This Trip
            <ArrowRight className="h-4.5 w-4.5" />
          </motion.button>
          <motion.a
            href="#packages"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="glass-dark flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
          >
            View Packages
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
