"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Compass, Heart, BadgeCheck } from "lucide-react";
import { slideLeft, slideRight, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { useBooking } from "@/components/BookingProvider";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To make world-class travel accessible to every Indian family — with honest pricing, handpicked stays, and itineraries crafted around you.",
  },
  {
    icon: Compass,
    title: "Our Vision",
    description:
      "To become India's most loved travel brand, known for turning once-in-a-lifetime dreams into effortlessly planned realities.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description:
      "Transparency first, travelers always. No hidden charges, no cookie-cutter tours — just genuine care from booking to homecoming.",
  },
];

const highlights = [
  "Government-registered travel company",
  "Certified & experienced local guides",
  "Tailor-made itineraries for every budget",
  "End-to-end support — visa to check-out",
];

export default function AboutStory() {
  const { openBooking } = useBooking();

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Story */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative"
          >
            <div className="relative h-[420px] overflow-hidden rounded-[24px] shadow-[var(--shadow-card-hover)] sm:h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900&auto=format&fit=crop"
                alt="Taj Mahal at sunrise — incredible India"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />
            </div>
            {/* Floating experience badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -bottom-6 -right-2 rounded-[20px] px-6 py-4 shadow-[var(--shadow-card)] sm:right-8"
            >
              <p className="text-3xl font-extrabold text-primary">10+</p>
              <p className="text-xs font-bold uppercase tracking-wider text-foreground/60">
                Years of Excellence
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <span className="mb-4 inline-block rounded-full bg-secondary-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-secondary-600">
              Our Story
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Crafting Journeys, <span className="text-gradient">Creating Memories</span>
            </h2>
            <p className="mt-5 leading-relaxed text-foreground/65">
              Voyage Travel began in 2016 with a single minibus, three friends,
              and one belief — that travel should feel personal, not packaged.
              What started as weekend trips to Manali has grown into a family of
              50,000+ happy travelers exploring everywhere from the ghats of
              Kedarnath to the beaches of Bali.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/65">
              Today, our team of 40+ travel experts designs every itinerary by
              hand. We partner directly with 250+ hotels, local guides, and
              transport providers — so you get better prices, real local
              experiences, and one number to call if anything ever goes wrong.
            </p>

            <ul className="mt-6 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-semibold text-foreground/75">
                  <BadgeCheck className="h-5 w-5 shrink-0 text-secondary" />
                  {item}
                </li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openBooking()}
              className="mt-8 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3.5 text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-shadow hover:shadow-xl"
            >
              Plan My Trip
            </motion.button>
          </motion.div>
        </div>

        {/* Mission / Vision / Values */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {values.map((value, i) => (
            <motion.article
              key={value.title}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group relative overflow-hidden rounded-[24px] bg-white p-8 shadow-[var(--shadow-card)] ring-1 ring-primary/5 transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-secondary-50 to-primary-50 opacity-70 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <span className="mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-[var(--shadow-glow)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <value.icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-extrabold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                  {value.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
