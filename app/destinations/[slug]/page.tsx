import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DESTINATION_DETAILS, getDestination } from "@/lib/destinations";
import DestinationHero from "@/components/DestinationHero";
import DestinationInfo from "@/components/DestinationInfo";
import DestinationPackages from "@/components/DestinationPackages";
import CTA from "@/components/CTA";

interface DestinationPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DESTINATION_DETAILS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) return { title: "Destination Not Found" };
  return {
    title: `${destination.name} Tour Packages`,
    description: `${destination.tagline} Explore ${destination.packages.length}+ handpicked ${destination.name} tour packages with hotels, transport, and meals included.`,
  };
}

export default async function DestinationPage({ params }: DestinationPageProps) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();

  return (
    <main className="flex-1">
      <DestinationHero destination={destination} />
      <DestinationInfo destination={destination} />
      <DestinationPackages destination={destination} />
      <CTA />
    </main>
  );
}
