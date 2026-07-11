import destinationsData from "./destinations-data.json";
import type { DestinationDetail } from "@/types";

export const DESTINATION_DETAILS =
  destinationsData as unknown as DestinationDetail[];

export function getDestination(slug: string): DestinationDetail | undefined {
  return DESTINATION_DETAILS.find((d) => d.slug === slug);
}
