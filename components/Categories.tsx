"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import { staggerContainer, zoomIn, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/SectionHeading";

export default function Categories() {
  return (
    <section id="categories" className="relative bg-gradient-to-b from-white via-primary-50/40 to-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated For You"
          title="Explore By"
          highlight="Category"
          subtitle="From sun-kissed beaches to sacred temples — find the journey that speaks to you."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {CATEGORIES.map((category, i) => (
            <motion.article
              key={category.id}
              variants={zoomIn}
              custom={i}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group relative overflow-hidden rounded-[24px] bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent" />
                <span className="glass absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-2xl text-primary shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <category.icon className="h-5 w-5" />
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-foreground">{category.name}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground/60">
                  {category.description}
                </p>
                <button className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-secondary-600 transition-all duration-200 hover:gap-3 hover:text-primary">
                  Explore
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
