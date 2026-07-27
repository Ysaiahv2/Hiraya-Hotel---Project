import { createContext, useContext, useMemo, useState } from "react";

const BookingContext = createContext(null);

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);

const defaultSearch = {
  checkIn: today.toISOString().slice(0, 10),
  checkOut: tomorrow.toISOString().slice(0, 10),
  rooms: [{ adults: 1, children: 0 }],
};

export function BookingProvider({ children }) {
  const [search, setSearch] = useState(defaultSearch);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedRate, setSelectedRate] = useState(null);
  const [addOns, setAddOns] = useState([]);

  const totalGuests = useMemo(
    () => search.rooms.reduce((sum, r) => sum + r.adults + r.children, 0),
    [search.rooms]
  );

  const nights = useMemo(() => {
    const inD = new Date(search.checkIn);
    const outD = new Date(search.checkOut);
    const diff = Math.round((outD - inD) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [search.checkIn, search.checkOut]);

  const value = useMemo(
    () => ({
      search,
      setSearch,
      selectedRoom,
      setSelectedRoom,
      selectedRate,
      setSelectedRate,
      addOns,
      setAddOns,
      totalGuests,
      nights,
    }),
    [search, selectedRoom, selectedRate, addOns, totalGuests, nights]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within a BookingProvider");
  return ctx;
}
