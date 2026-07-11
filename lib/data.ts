import {
  Compass,
  Palmtree,
  Mountain,
  Landmark,
  Plane,
  BadgeDollarSign,
  Headphones,
  ShieldCheck,
  MousePointerClick,
  Users,
  MapPin,
  Building2,
  Award,
} from "lucide-react";
import type {
  Category,
  Destination,
  TourPackage,
  Testimonial,
  Feature,
  Stat,
  GalleryImage,
} from "@/types";

export const NAV_LINKS: {
  label: string;
  href: string;
  hasDropdown?: boolean;
}[] = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/#destinations", hasDropdown: true },
  { label: "Packages", href: "/#packages" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const DESTINATIONS_MENU = {
  india: [
    { label: "Goa", description: "Beaches & nightlife", href: "/#destinations" },
    { label: "Kashmir", description: "Valleys & Dal Lake", href: "/#destinations" },
    { label: "Manali", description: "Himalayan adventures", href: "/#destinations" },
    { label: "Kedarnath", description: "Sacred char dham", href: "/#destinations" },
    { label: "Temple Tours", description: "Somnath, Tirupati & more", href: "/#categories" },
  ],
  international: [
    { label: "Nepal", description: "Himalayan escapes", href: "/#destinations" },
    { label: "Dubai", description: "Luxury & desert safari", href: "/#destinations" },
    { label: "Thailand", description: "Islands & street food", href: "/#destinations" },
    { label: "Bali", description: "Island of the gods", href: "/#destinations" },
    { label: "Singapore", description: "City of wonders", href: "/#destinations" },
    { label: "Maldives", description: "Overwater villas", href: "/#destinations" },
  ],
};

export const CATEGORIES: Category[] = [
  {
    id: "travel",
    name: "Travel",
    description:
      "Explore India's most beautiful destinations with customized tour packages.",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop",
    icon: Compass,
  },
  {
    id: "goa",
    name: "Goa",
    description:
      "Experience pristine beaches, nightlife, water sports, luxury resorts, and vibrant culture.",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop",
    icon: Palmtree,
  },
  {
    id: "kashmir",
    name: "Kashmir",
    description:
      "Discover snow-covered mountains, Dal Lake, Gulmarg, Sonmarg, and breathtaking valleys.",
    image:
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&auto=format&fit=crop",
    icon: Mountain,
  },
  {
    id: "temple",
    name: "Temple",
    description:
      "Visit India's most sacred temples including Kedarnath, Badrinath, Somnath, and Tirupati.",
    image:
      "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=800&auto=format&fit=crop",
    icon: Landmark,
  },
  {
    id: "international",
    name: "International",
    description:
      "Explore Nepal, Dubai, Thailand, Bali, Singapore, Maldives, and Europe.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop",
    icon: Plane,
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: "goa",
    name: "Goa",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1587922546307-776227941871?w=800&auto=format&fit=crop",
    rating: 4.8,
    reviews: 2340,
    startingPrice: 12999,
    duration: "4D / 3N",
    tag: "Beach Paradise",
  },
  {
    id: "kashmir",
    name: "Kashmir",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=800&auto=format&fit=crop",
    rating: 4.9,
    reviews: 1985,
    startingPrice: 18999,
    duration: "6D / 5N",
    tag: "Heaven on Earth",
  },
  {
    id: "manali",
    name: "Manali",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&auto=format&fit=crop",
    rating: 4.7,
    reviews: 3120,
    startingPrice: 9999,
    duration: "5D / 4N",
    tag: "Adventure Hub",
  },
  {
    id: "kedarnath",
    name: "Kedarnath",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1612438214708-f428a707dd4e?w=800&auto=format&fit=crop",
    rating: 4.9,
    reviews: 1560,
    startingPrice: 14999,
    duration: "5D / 4N",
    tag: "Sacred Journey",
  },
  {
    id: "nepal",
    name: "Nepal",
    country: "Nepal",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop",
    rating: 4.8,
    reviews: 1240,
    startingPrice: 24999,
    duration: "6D / 5N",
    tag: "Himalayan Escape",
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "UAE",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop",
    rating: 4.9,
    reviews: 4230,
    startingPrice: 49999,
    duration: "5D / 4N",
    tag: "Luxury Escape",
  },
  {
    id: "thailand",
    name: "Thailand",
    country: "Thailand",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&auto=format&fit=crop",
    rating: 4.7,
    reviews: 3890,
    startingPrice: 39999,
    duration: "6D / 5N",
    tag: "Tropical Bliss",
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
    rating: 4.9,
    reviews: 5120,
    startingPrice: 54999,
    duration: "7D / 6N",
    tag: "Island of Gods",
  },
];

export const PACKAGES: TourPackage[] = [
  {
    id: "goa-beach-bliss",
    name: "Goa Beach Bliss",
    image:
      "https://images.unsplash.com/photo-1451440063999-77a8b2960d2b?w=800&auto=format&fit=crop",
    duration: "4 Days / 3 Nights",
    hotelRating: 5,
    transportIncluded: true,
    mealsIncluded: true,
    price: 15999,
    oldPrice: 21999,
    tag: "Best Seller",
  },
  {
    id: "kashmir-paradise",
    name: "Kashmir Paradise Tour",
    image:
      "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&auto=format&fit=crop",
    duration: "6 Days / 5 Nights",
    hotelRating: 4,
    transportIncluded: true,
    mealsIncluded: true,
    price: 22999,
    oldPrice: 28999,
    tag: "Popular",
  },
  {
    id: "chardham-yatra",
    name: "Char Dham Yatra",
    image:
      "https://images.unsplash.com/photo-1612438214708-f428a707dd4e?w=800&auto=format&fit=crop",
    duration: "10 Days / 9 Nights",
    hotelRating: 4,
    transportIncluded: true,
    mealsIncluded: true,
    price: 34999,
    tag: "Spiritual",
  },
  {
    id: "dubai-luxury",
    name: "Dubai Luxury Getaway",
    image:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&auto=format&fit=crop",
    duration: "5 Days / 4 Nights",
    hotelRating: 5,
    transportIncluded: true,
    mealsIncluded: false,
    price: 59999,
    oldPrice: 74999,
    tag: "Luxury",
  },
  {
    id: "bali-honeymoon",
    name: "Bali Honeymoon Special",
    image:
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&auto=format&fit=crop",
    duration: "7 Days / 6 Nights",
    hotelRating: 5,
    transportIncluded: true,
    mealsIncluded: true,
    price: 64999,
    oldPrice: 79999,
    tag: "Honeymoon",
  },
  {
    id: "thailand-explorer",
    name: "Thailand Explorer",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&auto=format&fit=crop",
    duration: "6 Days / 5 Nights",
    hotelRating: 4,
    transportIncluded: true,
    mealsIncluded: true,
    price: 44999,
    tag: "Trending",
  },
];

export const FEATURES: Feature[] = [
  {
    id: "price",
    title: "Best Price Guarantee",
    description:
      "We promise unbeatable prices on every package. Found it cheaper? We'll match it.",
    icon: BadgeDollarSign,
  },
  {
    id: "support",
    title: "24×7 Support",
    description:
      "Our travel experts are available around the clock, before and during your trip.",
    icon: Headphones,
  },
  {
    id: "trusted",
    title: "Trusted by Thousands",
    description:
      "Over 50,000 happy travelers have explored the world with Voyage Travel.",
    icon: ShieldCheck,
  },
  {
    id: "booking",
    title: "Easy Online Booking",
    description:
      "Book your dream vacation in minutes with our secure and simple checkout.",
    icon: MousePointerClick,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Aarav Sharma",
    avatar: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    review:
      "Our Kashmir trip was flawless — the houseboat stay on Dal Lake and the Gulmarg gondola ride were unforgettable. Voyage handled everything perfectly.",
    destination: "Kashmir, India",
  },
  {
    id: "t2",
    name: "Priya Nair",
    avatar: "https://i.pravatar.cc/150?img=47",
    rating: 5,
    review:
      "Best honeymoon ever! The Bali package included private villa stays and candle-lit dinners. Every detail felt premium and personal.",
    destination: "Bali, Indonesia",
  },
  {
    id: "t3",
    name: "Rahul Verma",
    avatar: "https://i.pravatar.cc/150?img=33",
    rating: 4.5,
    review:
      "The Char Dham Yatra was so well organized — comfortable hotels, helpful guides, and smooth transport through the mountains. Highly recommended.",
    destination: "Kedarnath, India",
  },
  {
    id: "t4",
    name: "Sneha Kulkarni",
    avatar: "https://i.pravatar.cc/150?img=25",
    rating: 5,
    review:
      "Dubai with Voyage was pure luxury — desert safari, Burj Khalifa at sunset, and a 5-star stay, all at a price that surprised us. 10/10!",
    destination: "Dubai, UAE",
  },
];

export const STATS: Stat[] = [
  { id: "travelers", value: 50000, suffix: "+", label: "Happy Travelers", icon: Users },
  { id: "destinations", value: 500, suffix: "+", label: "Destinations", icon: MapPin },
  { id: "hotels", value: 250, suffix: "+", label: "Partner Hotels", icon: Building2 },
  { id: "experience", value: 10, suffix: "", label: "Years Experience", icon: Award },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&auto=format&fit=crop",
    alt: "Snow-capped mountain peaks at sunrise",
    height: "tall",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=700&auto=format&fit=crop",
    alt: "Palm trees on a Goa beach",
    height: "short",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=700&auto=format&fit=crop",
    alt: "Dubai skyline in the desert evening",
    height: "medium",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=700&auto=format&fit=crop",
    alt: "Rice terraces in Bali",
    height: "medium",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=700&auto=format&fit=crop",
    alt: "Longtail boat in Thailand lagoon",
    height: "tall",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=700&auto=format&fit=crop",
    alt: "Himalayan monastery in Nepal",
    height: "short",
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=700&auto=format&fit=crop",
    alt: "Ancient Indian temple at dusk",
    height: "medium",
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=700&auto=format&fit=crop",
    alt: "Manali valley with pine forests",
    height: "tall",
  },
];

export const FOOTER_LINKS = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/#destinations" },
    { label: "Packages", href: "/#packages" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  destinations: [
    { label: "Goa", href: "/#destinations" },
    { label: "Kashmir", href: "/#destinations" },
    { label: "Manali", href: "/#destinations" },
    { label: "Dubai", href: "/#destinations" },
    { label: "Bali", href: "/#destinations" },
    { label: "Thailand", href: "/#destinations" },
  ],
};

export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
