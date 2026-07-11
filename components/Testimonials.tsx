"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote, MapPin } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/SectionHeading";

export default function Testimonials() {
  return (
    <section className="relative bg-gradient-to-b from-white via-primary-50/40 to-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Traveler Stories"
          title="What Our Travelers"
          highlight="Say"
          subtitle="Real experiences from real journeys — hear it from the people who've been there."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.figure
              key={testimonial.id}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="glass relative flex flex-col rounded-[24px] p-7 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-secondary/20" />

              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    className={`h-4 w-4 ${
                      s < Math.round(testimonial.rating)
                        ? "fill-accent text-accent"
                        : "fill-foreground/10 text-foreground/10"
                    }`}
                  />
                ))}
              </div>

              <blockquote className="flex-1 text-sm leading-relaxed text-foreground/70">
                &ldquo;{testimonial.review}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-primary/8 pt-5">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-secondary/40"
                />
                <div>
                  <p className="text-sm font-bold text-foreground">{testimonial.name}</p>
                  <p className="flex items-center gap-1 text-xs font-medium text-foreground/50">
                    <MapPin className="h-3 w-3 text-secondary" />
                    {testimonial.destination}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
