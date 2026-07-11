import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AboutStory from "@/components/AboutStory";
import Statistics from "@/components/Statistics";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Voyage Travel — 10+ years of crafting unforgettable journeys across India and the world. Meet the team behind 50,000+ happy travelers.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Who We Are"
        title="About"
        highlight="Voyage Travel"
        subtitle="Ten years, fifty thousand travelers, and a million memories — this is our story."
        breadcrumb="About Us"
      />
      <AboutStory />
      <Statistics />
      <WhyChooseUs />
      <CTA />
    </main>
  );
}
