import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Voyage Travel — call, email, or visit us in Goa. Our travel experts reply within hours to help plan your perfect trip.",
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="We're Here To Help"
        title="Contact"
        highlight="Us"
        subtitle="Questions, custom trips, or just travel dreams — drop us a line and we'll make it happen."
        breadcrumb="Contact"
      />
      <ContactSection />
    </main>
  );
}
