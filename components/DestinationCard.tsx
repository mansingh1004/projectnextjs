"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Clock, Heart, ArrowRight, MapPin } from "lucide-react";
import type { Destination } from "@/types";
import { formatINR } from "@/lib/data";
import { fadeUp } from "@/lib/motion";

interface DestinationCardProps {
  destination: Destination;
  index: number;
}

export default function DestinationCard({ destination, index }: DestinationCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.article
      variants={fadeUp}
      custom={index}
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative overflow-hidden rounded-[24px] bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/70 via-transparent to-transparent" />

        {destination.tag && (
          <span className="glass absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-xs font-bold text-primary shadow-md">
            {destination.tag}
          </span>
        )}

        <motion.button
          aria-label={liked ? "Remove from favorites" : "Add to favorites"}
          onClick={() => setLiked((v) => !v)}
          whileTap={{ scale: 0.8 }}
          className="glass absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full shadow-md transition-transform duration-200 hover:scale-110"
        >
          <Heart
            className={`h-4.5 w-4.5 transition-colors duration-200 ${
              liked ? "fill-accent text-accent" : "text-primary"
            }`}
          />
        </motion.button>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            <h3 className="text-xl font-extrabold text-white drop-shadow">
              {destination.name}
            </h3>
            <p className="flex items-center gap-1 text-xs font-medium text-white/80">
              <MapPin className="h-3 w-3" />
              {destination.country}
            </p>
          </div>
          <span className="glass flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-primary shadow-md">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            {destination.rating}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/45">
              Starting from
            </p>
            <p className="text-xl font-extrabold text-primary">
              {formatINR(destination.startingPrice)}
              <span className="text-xs font-medium text-foreground/50"> / person</span>
            </p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-secondary-50 px-3 py-1.5 text-xs font-bold text-secondary-600">
            <Clock className="h-3.5 w-3.5" />
            {destination.duration}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border-2 border-primary/15 py-2.5 text-sm font-bold text-primary transition-all duration-300 hover:border-transparent hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white hover:shadow-[var(--shadow-glow)]"
        >
          Explore
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.article>
  );
}
