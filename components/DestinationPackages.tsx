"use client";

import { motion } from "framer-motion";
import type { DestinationDetail } from "@/types";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/SectionHeading";
import PackageCard from "@/components/PackageCard";

export default function DestinationPackages({
  destination,
}: {
  destination: DestinationDetail;
}) {
  return (
    <section
      id="packages"
      className="relative scroll-mt-24 bg-gradient-to-b from-white via-secondary-50/40 to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Handpicked For You"
          title={`${destination.name} Tour`}
          highlight="Packages"
          subtitle={`From budget escapes to luxury retreats — find the perfect ${destination.name} experience for your travel style.`}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3"
        >
          {destination.packages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
