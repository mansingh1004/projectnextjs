"use client";

import { motion } from "framer-motion";
import { DESTINATIONS } from "@/lib/data";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/SectionHeading";
import DestinationCard from "@/components/DestinationCard";

export default function Destinations() {
  return (
    <section id="destinations" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Top Picks"
          title="Popular"
          highlight="Destinations"
          subtitle="Handpicked places loved by thousands of travelers — from the Himalayas to island paradises."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {DESTINATIONS.map((destination, i) => (
            <DestinationCard key={destination.id} destination={destination} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
