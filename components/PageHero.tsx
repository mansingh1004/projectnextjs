"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  breadcrumb: string;
}

export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-700 to-secondary-700 pb-20 pt-36 sm:pb-24 sm:pt-44">
      {/* Decorative blobs */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -24, 0], x: [0, 16, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-secondary/20 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 24, 0], x: [0, -16, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="glass-dark mb-5 inline-block rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest text-white"
        >
          {eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          {title}{" "}
          {highlight && (
            <span className="bg-gradient-to-r from-secondary-300 to-accent bg-clip-text text-transparent">
              {highlight}
            </span>
          )}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-base text-white/80 sm:text-lg"
          >
            {subtitle}
          </motion.p>
        )}

        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          aria-label="Breadcrumb"
          className="mt-7 flex items-center justify-center gap-1.5 text-sm text-white/60"
        >
          <Link
            href="/"
            className="flex items-center gap-1 transition-colors hover:text-white"
          >
            <Home className="h-3.5 w-3.5" />
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-white">{breadcrumb}</span>
        </motion.nav>
      </div>
    </section>
  );
}
