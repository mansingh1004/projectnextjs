"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { STATS } from "@/lib/data";
import { staggerContainer, zoomIn, viewportOnce } from "@/lib/motion";
import type { Stat } from "@/types";

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 2200, bounce: 0 });
  const display = useTransform(spring, (v) =>
    `${Math.round(v).toLocaleString("en-IN")}${stat.suffix}`
  );

  useEffect(() => {
    if (inView) motionValue.set(stat.value);
  }, [inView, motionValue, stat.value]);

  return (
    <span ref={ref} className="text-4xl font-extrabold text-white sm:text-5xl">
      <motion.span>{display}</motion.span>
    </span>
  );
}

export default function Statistics() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-800 via-primary to-primary-700 py-20 sm:py-24">
      {/* Decorative blobs */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-secondary/20 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-6 lg:grid-cols-4"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.id}
              variants={zoomIn}
              custom={i}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="glass-dark flex flex-col items-center gap-3 rounded-[24px] px-6 py-10 text-center shadow-[var(--shadow-card)]"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-secondary to-secondary-600 text-white shadow-[var(--shadow-glow)]">
                <stat.icon className="h-6 w-6" />
              </span>
              <Counter stat={stat} />
              <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
