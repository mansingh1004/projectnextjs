import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Destinations from "@/components/Destinations";
import TourPackages from "@/components/TourPackages";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Statistics from "@/components/Statistics";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Categories />
      <Destinations />
      <TourPackages />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <Statistics />
      <CTA />
    </main>
  );
}
