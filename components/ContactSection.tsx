"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  User,
  MessageSquare,
  CheckCircle2,
  Tag,
} from "lucide-react";
import { slideLeft, slideRight, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

interface ContactInfo {
  icon: typeof Phone;
  title: string;
  lines: string[];
  href?: string;
  external?: boolean;
}

const contactInfo: ContactInfo[] = [
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 98765 43210", "+91 91234 56789"],
    href: "tel:+919876543210",
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@voyagetravel.com", "bookings@voyagetravel.com"],
    href: "mailto:hello@voyagetravel.com",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["21 Marine Drive, Panaji", "Goa 403001, India"],
    href: "https://www.google.com/maps/search/?api=1&query=21+Marine+Drive+Panaji+Goa+403001",
    external: true,
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon–Sat: 9 AM – 8 PM", "Sunday: 10 AM – 5 PM"],
  },
];

const inputWrap =
  "flex items-center gap-3 rounded-2xl bg-primary-50/60 px-4 py-3.5 ring-1 ring-primary/10 transition-all duration-200 focus-within:bg-white focus-within:ring-2 focus-within:ring-secondary";
const inputBase =
  "w-full bg-transparent text-sm font-semibold text-foreground outline-none placeholder:font-normal placeholder:text-foreground/70";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Info cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {contactInfo.map((info, i) => {
            const cardClass =
              "group rounded-[24px] bg-white p-7 text-center shadow-[var(--shadow-card)] ring-1 ring-primary/5 transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]";
            const cardMotion = {
              variants: fadeUp,
              custom: i,
              whileHover: { y: -8 },
              transition: { type: "spring", stiffness: 300, damping: 22 },
            } as const;
            const content = (
              <>
                <span className="mb-4 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-[var(--shadow-glow)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <info.icon className="h-6 w-6" />
                </span>
                <h3 className="text-base font-extrabold text-foreground">
                  {info.title}
                </h3>
                {info.lines.map((line) => (
                  <p key={line} className="mt-1 text-sm text-foreground/60">
                    {line}
                  </p>
                ))}
              </>
            );
            return info.href ? (
              <motion.a
                key={info.title}
                href={info.href}
                {...(info.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                {...cardMotion}
                className={cardClass}
              >
                {content}
              </motion.a>
            ) : (
              <motion.div key={info.title} {...cardMotion} className={cardClass}>
                {content}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Form + side panel */}
        <div className="mt-20 grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Side panel */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-2"
          >
            <span className="mb-4 inline-block rounded-full bg-secondary-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-secondary-600">
              Get In Touch
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Let&apos;s Plan Your <span className="text-gradient">Perfect Trip</span>
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/60">
              Have a question about a package, need a custom itinerary, or just
              want travel advice? Send us a message — our experts reply within a
              few hours on working days.
            </p>

            <div className="relative mt-8 overflow-hidden rounded-[24px] bg-gradient-to-br from-primary via-primary-600 to-secondary-600 p-8 text-white shadow-[var(--shadow-card-hover)]">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <h3 className="relative text-lg font-extrabold">
                Prefer to talk directly?
              </h3>
              <p className="relative mt-2 text-sm text-white/80">
                Our travel experts are one call away — no bots, no waiting music.
              </p>
              <a
                href="tel:+919876543210"
                className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-primary transition-transform hover:scale-105"
              >
                <Phone className="h-4.5 w-4.5" />
                +91 98765 43210
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-3"
          >
            <div className="glass rounded-[24px] p-6 shadow-[var(--shadow-card)] sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center py-14 text-center"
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
                    Message Sent!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-foreground/60">
                    Thanks for reaching out. Our team will get back to you
                    within a few working hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-transform hover:scale-105"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className={inputWrap}>
                      <User className="h-4.5 w-4.5 shrink-0 text-secondary" />
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder="Full name *"
                        aria-label="Full name"
                        className={inputBase}
                      />
                    </div>
                    <div className={inputWrap}>
                      <Phone className="h-4.5 w-4.5 shrink-0 text-secondary" />
                      <input
                        name="phone"
                        type="tel"
                        required
                        pattern="[0-9+\-\s]{10,15}"
                        title="Enter a valid phone number (10-15 digits)"
                        placeholder="Phone number *"
                        aria-label="Phone number"
                        className={inputBase}
                      />
                    </div>
                  </div>
                  <div className={inputWrap}>
                    <Mail className="h-4.5 w-4.5 shrink-0 text-secondary" />
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="Email address *"
                      aria-label="Email address"
                      className={inputBase}
                    />
                  </div>
                  <div className={inputWrap}>
                    <Tag className="h-4.5 w-4.5 shrink-0 text-secondary" />
                    <input
                      name="subject"
                      type="text"
                      placeholder="Subject (e.g. Kashmir package query)"
                      aria-label="Subject"
                      className={inputBase}
                    />
                  </div>
                  <div className={`${inputWrap} items-start`}>
                    <MessageSquare className="mt-1 h-4.5 w-4.5 shrink-0 text-secondary" />
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your dream trip... *"
                      aria-label="Message"
                      className={`${inputBase} resize-none`}
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary py-4 text-base font-bold text-white shadow-[var(--shadow-glow)] transition-shadow hover:shadow-xl sm:w-auto sm:px-10"
                  >
                    <Send className="h-5 w-5" />
                    Send Message
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
