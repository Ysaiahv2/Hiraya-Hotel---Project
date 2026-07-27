import { CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../../context/BookingContext";
import GuestSelector from "./GuestSelector";

export default function RoomSearchBar({ onSearch, className = "" }) {
  const { search, setSearch } = useBooking();
  const navigate = useNavigate();

  const handleFind = () => {
    if (onSearch) onSearch(search);
    else navigate("/rooms");
  };

  return (
    <div className={`bg-white rounded-2xl shadow-soft border border-burgundy/10 p-4 sm:p-5 ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <label className="input-field flex items-center justify-between cursor-pointer">
          <span>
            <span className="block text-[11px] text-burgundy/60 font-semibold">Check-In</span>
            <input
              type="date"
              value={search.checkIn}
              onChange={(e) => setSearch((s) => ({ ...s, checkIn: e.target.value }))}
              className="bg-transparent outline-none font-body text-sm"
            />
          </span>
          <CalendarDays size={16} className="text-burgundy/50" />
        </label>

        <label className="input-field flex items-center justify-between cursor-pointer">
          <span>
            <span className="block text-[11px] text-burgundy/60 font-semibold">Check-Out</span>
            <input
              type="date"
              value={search.checkOut}
              onChange={(e) => setSearch((s) => ({ ...s, checkOut: e.target.value }))}
              className="bg-transparent outline-none font-body text-sm"
            />
          </span>
          <CalendarDays size={16} className="text-burgundy/50" />
        </label>

        <GuestSelector rooms={search.rooms} onChange={(rooms) => setSearch((s) => ({ ...s, rooms }))} />

        <button onClick={handleFind} className="btn-primary w-full">
          Find Room
        </button>
      </div>
    </div>
  );
}
