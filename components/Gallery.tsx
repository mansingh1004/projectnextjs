"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { GALLERY_IMAGES } from "@/lib/data";
import { zoomIn, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/SectionHeading";

const heightClass = {
  tall: "h-96",
  medium: "h-72",
  short: "h-56",
} as const;

export default function Gallery() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Moments Captured"
          title="Travel"
          highlight="Gallery"
          subtitle="A glimpse of the breathtaking moments waiting for you around the world."
        />

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4 [column-fill:_balance]">
          {GALLERY_IMAGES.map((image, i) => (
            <motion.figure
              key={image.id}
              variants={zoomIn}
              custom={i % 4}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className={`group relative mb-5 break-inside-avoid overflow-hidden rounded-[24px] shadow-[var(--shadow-card)] ${heightClass[image.height]}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="absolute inset-x-0 bottom-0 flex translate-y-6 items-center gap-2 p-5 text-sm font-semibold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <Camera className="h-4 w-4 text-secondary-300" />
                {image.alt}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
