"use client";

import { motion } from "framer-motion";
import { Sparkles, Sun, Clock, Globe } from "lucide-react";
import type { DestinationDetail } from "@/types";
import { slideLeft, slideRight, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function DestinationInfo({
  destination,
}: {
  destination: DestinationDetail;
}) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-14">
          {/* Description */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-2"
          >
            <span className="mb-4 inline-block rounded-full bg-secondary-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-secondary-600">
              Overview
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Discover <span className="text-gradient">{destination.name}</span>
            </h2>
            <div className="mt-6 space-y-5">
              {destination.description.map((paragraph, i) => (
                <p key={i} className="leading-relaxed text-foreground/65">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Quick info card */}
          <motion.aside
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="sticky top-28 overflow-hidden rounded-[24px] bg-gradient-to-br from-primary via-primary-600 to-secondary-600 p-8 text-white shadow-[var(--shadow-card-hover)]">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <h3 className="relative text-lg font-extrabold">Trip Essentials</h3>
              <ul className="relative mt-6 space-y-5">
                <li className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15">
                    <Sun className="h-5 w-5 text-accent-200" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-white/60">
                      Best Time to Visit
                    </span>
                    <span className="text-sm font-bold">{destination.bestTime}</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15">
                    <Clock className="h-5 w-5 text-accent-200" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-white/60">
                      Ideal Duration
                    </span>
                    <span className="text-sm font-bold">{destination.idealDuration}</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15">
                    <Globe className="h-5 w-5 text-accent-200" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-white/60">
                      Region
                    </span>
                    <span className="text-sm font-bold">{destination.region}</span>
                  </span>
                </li>
              </ul>
            </div>
          </motion.aside>
        </div>

        {/* Highlights */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-20"
        >
          <motion.h3
            variants={fadeUp}
            className="mb-8 text-center text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
          >
            Top Highlights of <span className="text-gradient">{destination.name}</span>
          </motion.h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destination.highlights.map((highlight, i) => (
              <motion.div
                key={highlight.title}
                variants={fadeUp}
                custom={i % 3}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group flex items-start gap-4 rounded-[20px] bg-white p-5 shadow-[var(--shadow-soft)] ring-1 ring-primary/5 transition-shadow duration-300 hover:shadow-[var(--shadow-card)]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-[var(--shadow-glow)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Sparkles className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-extrabold text-foreground">
                    {highlight.title}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-foreground/60">
                    {highlight.detail}
                  </span>
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
