"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { FOOTER_LINKS } from "@/lib/data";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z" />
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.5 6.5a3 3 0 0 0-2.12-2.13C19.5 3.86 12 3.86 12 3.86s-7.5 0-9.38.51A3 3 0 0 0 .5 6.5 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.5 3 3 0 0 0 2.12 2.13c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3 3 0 0 0 2.12-2.13A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.5ZM9.6 15.6V8.4L15.83 12 9.6 15.6Z" />
    </svg>
  );
}

const socials = [
  { label: "Facebook", icon: FacebookIcon, href: "#" },
  { label: "Instagram", icon: InstagramIcon, href: "#" },
  { label: "X (Twitter)", icon: XIcon, href: "#" },
  { label: "YouTube", icon: YoutubeIcon, href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary-900 pt-16 text-white sm:pt-20">
      <div className="absolute -top-32 left-1/4 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute -bottom-32 right-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8"
      >
        {/* Company info */}
        <motion.div variants={fadeUp} custom={0}>
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-primary-500 to-secondary text-white shadow-[var(--shadow-glow)]">
              <Compass className="h-5 w-5" />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Voyage<span className="text-accent">Travel</span>
            </span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            Crafting unforgettable journeys since 2016. From India&apos;s hidden gems
            to the world&apos;s iconic wonders — we take you there in style.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                whileHover={{ scale: 1.15, y: -3 }}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/8 text-white/70 ring-1 ring-white/10 transition-colors hover:bg-secondary hover:text-white"
              >
                <social.icon className="h-4.5 w-4.5" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Quick links */}
        <motion.nav variants={fadeUp} custom={1} aria-label="Quick links">
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-widest text-secondary-300">
            Quick Links
          </h3>
          <ul className="space-y-3">
            {FOOTER_LINKS.quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="group flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:translate-x-1" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.nav>

        {/* Popular destinations */}
        <motion.nav variants={fadeUp} custom={2} aria-label="Popular destinations">
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-widest text-secondary-300">
            Popular Destinations
          </h3>
          <ul className="space-y-3">
            {FOOTER_LINKS.destinations.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="group flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <MapPin className="h-3.5 w-3.5 text-secondary transition-transform duration-200 group-hover:scale-125" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.nav>

        {/* Contact info */}
        <motion.div variants={fadeUp} custom={3}>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-widest text-secondary-300">
            Contact Us
          </h3>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" />
              <span>
                21 Marine Drive, Panaji,
                <br />
                Goa 403001, India
              </span>
            </li>
            <li>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone className="h-4.5 w-4.5 shrink-0 text-accent" />
                +91 98765 43210
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@voyagetravel.com"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail className="h-4.5 w-4.5 shrink-0 text-accent" />
                hello@voyagetravel.com
              </a>
            </li>
          </ul>
        </motion.div>
      </motion.div>

      {/* Copyright */}
      <div className="relative border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-white/50 sm:flex-row sm:px-6 lg:px-8">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} Voyage Travel. All rights reserved.
          </p>
          <p className="flex items-center gap-4">
            <Link href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
