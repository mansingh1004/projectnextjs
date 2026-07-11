"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall, Plane } from "lucide-react";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { useBooking } from "@/components/BookingProvider";

export default function CTA() {
  const { openBooking } = useBooking();

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-primary via-primary-600 to-secondary-600 px-6 py-16 text-center shadow-[var(--shadow-card-hover)] sm:px-12 sm:py-20"
        >
          {/* Floating plane */}
          <motion.span
            aria-hidden
            animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[8%] top-[18%] hidden text-white/20 md:block"
          >
            <Plane className="h-16 w-16" />
          </motion.span>
          <motion.span
            aria-hidden
            animate={{ y: [0, 16, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[15%] right-[8%] hidden text-white/20 md:block"
          >
            <Plane className="h-20 w-20" />
          </motion.span>
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent/25 blur-3xl" />

          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Ready For Your Next{" "}
              <span className="bg-gradient-to-r from-accent-200 to-accent bg-clip-text text-transparent">
                Adventure?
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg">
              Let our travel experts craft your perfect getaway. Unforgettable
              memories are just one click away.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => openBooking()}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-500 px-9 py-4 text-base font-bold text-white shadow-xl shadow-accent/30 sm:w-auto"
              >
                Book Now
                <ArrowRight className="h-5 w-5" />
              </motion.button>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="glass-dark flex w-full items-center justify-center gap-2 rounded-full px-9 py-4 text-base font-bold text-white transition-colors hover:bg-white/20"
                >
                  <PhoneCall className="h-5 w-5" />
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
