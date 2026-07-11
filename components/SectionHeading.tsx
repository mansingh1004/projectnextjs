"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
    >
      <span className="mb-4 inline-block rounded-full bg-secondary-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-secondary-600">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-foreground/60 sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}
