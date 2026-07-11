"use client";

import { createContext, useCallback, useContext, useState } from "react";
import BookingModal from "@/components/BookingModal";

interface BookingContextValue {
  openBooking: (packageName?: string) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}

export default function BookingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [packageName, setPackageName] = useState<string | undefined>(undefined);

  const openBooking = useCallback((name?: string) => {
    setPackageName(name);
    setOpen(true);
  }, []);

  const closeBooking = useCallback(() => setOpen(false), []);

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}
      <BookingModal open={open} packageName={packageName} onClose={closeBooking} />
    </BookingContext.Provider>
  );
}
