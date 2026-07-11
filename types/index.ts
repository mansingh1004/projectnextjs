import type { LucideIcon } from "lucide-react";

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: LucideIcon;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  rating: number;
  reviews: number;
  startingPrice: number;
  duration: string;
  tag?: string;
}

export interface TourPackage {
  id: string;
  name: string;
  image: string;
  duration: string;
  hotelRating: number;
  transportIncluded: boolean;
  mealsIncluded: boolean;
  price: number;
  oldPrice?: number;
  tag?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  review: string;
  destination: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
}

export interface DestinationHighlight {
  title: string;
  detail: string;
}

export interface DestinationDetail {
  slug: string;
  name: string;
  region: "India" | "International";
  tagline: string;
  heroImage: string;
  description: string[];
  highlights: DestinationHighlight[];
  bestTime: string;
  idealDuration: string;
  startingPrice: number;
  rating: number;
  packages: TourPackage[];
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  height: "tall" | "medium" | "short";
}
