"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Clock, Bus, UtensilsCrossed, ArrowRight } from "lucide-react";
import { PACKAGES, formatINR } from "@/lib/data";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/SectionHeading";

export default function TourPackages() {
  return (
    <section
      id="packages"
      className="relative bg-gradient-to-b from-white via-secondary-50/40 to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="All-Inclusive Deals"
          title="Premium Tour"
          highlight="Packages"
          subtitle="Thoughtfully crafted itineraries with stays, transport, and meals — all taken care of."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3"
        >
          {PACKAGES.map((pkg, i) => (
            <motion.article
              key={pkg.id}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group overflow-hidden rounded-[24px] bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={pkg.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent" />
                {pkg.tag && (
                  <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-accent to-accent-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg shadow-accent/30">
                    {pkg.tag}
                  </span>
                )}
                <span className="glass absolute bottom-4 left-4 flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-primary shadow-md">
                  <Clock className="h-3.5 w-3.5" />
                  {pkg.duration}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-extrabold text-foreground">{pkg.name}</h3>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary">
                    {Array.from({ length: pkg.hotelRating }).map((_, s) => (
                      <Star key={s} className="h-3 w-3 fill-accent text-accent" />
                    ))}
                    Hotel
                  </span>
                  {pkg.transportIncluded && (
                    <span className="flex items-center gap-1.5 rounded-full bg-secondary-50 px-3 py-1.5 text-xs font-semibold text-secondary-600">
                      <Bus className="h-3.5 w-3.5" />
                      Transport
                    </span>
                  )}
                  {pkg.mealsIncluded && (
                    <span className="flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1.5 text-xs font-semibold text-accent-600">
                      <UtensilsCrossed className="h-3.5 w-3.5" />
                      Meals
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-primary/8 pt-5">
                  <div>
                    {pkg.oldPrice && (
                      <p className="text-xs font-medium text-foreground/40 line-through">
                        {formatINR(pkg.oldPrice)}
                      </p>
                    )}
                    <p className="text-2xl font-extrabold text-primary">
                      {formatINR(pkg.price)}
                      <span className="text-xs font-medium text-foreground/50">
                        {" "}
                        / person
                      </span>
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-shadow hover:shadow-xl"
                  >
                    Book Now
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
