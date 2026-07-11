import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import BookingProvider from "@/components/BookingProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://voyagetravel.example.com"),
  title: {
    default: "Voyage Travel — Discover Your Dream Destination",
    template: "%s | Voyage Travel",
  },
  description:
    "Explore the world's most beautiful places with unforgettable travel experiences. Premium tour packages for Goa, Kashmir, Manali, Kedarnath, Nepal, Dubai, Thailand, Bali and more.",
  keywords: [
    "travel",
    "tour packages",
    "Goa",
    "Kashmir",
    "Kedarnath",
    "international tours",
    "holiday packages",
    "Voyage Travel",
  ],
  openGraph: {
    title: "Voyage Travel — Discover Your Dream Destination",
    description:
      "Explore the world's most beautiful places with unforgettable travel experiences.",
    type: "website",
    siteName: "Voyage Travel",
  },
  twitter: {
    card: "summary_large_image",
    title: "Voyage Travel — Discover Your Dream Destination",
    description:
      "Explore the world's most beautiful places with unforgettable travel experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white">
        <BookingProvider>
          <Navbar />
          {children}
          <Footer />
        </BookingProvider>
      </body>
    </html>
  );
}
