"use client";

import { motion } from "framer-motion";
import { FEATURES } from "@/lib/data";
import { staggerContainer, slideLeft, slideRight, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/SectionHeading";

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Voyage Promise"
          title="Why Choose"
          highlight="Us?"
          subtitle="We obsess over every detail so your only job is to enjoy the journey."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((feature, i) => (
            <motion.article
              key={feature.id}
              variants={i % 2 === 0 ? slideLeft : slideRight}
              custom={Math.floor(i / 2)}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group relative overflow-hidden rounded-[24px] bg-white p-7 shadow-[var(--shadow-card)] ring-1 ring-primary/5 transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-secondary-50 to-primary-50 opacity-70 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <span className="mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-[var(--shadow-glow)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <feature.icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-extrabold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                  {feature.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
