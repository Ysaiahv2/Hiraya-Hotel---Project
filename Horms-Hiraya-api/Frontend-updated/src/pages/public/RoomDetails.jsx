import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ChevronLeft, Users, Wifi, Tv, Refrigerator, Bath } from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import roomService from "../../services/roomService";
import { normalizeRoom } from "../../utils/normalizeRoom";
import { mockRatePlans } from "../../data/mockRooms";
import { useBooking } from "../../context/BookingContext";
import { useAuth } from "../../context/AuthContext";
import BookingForm from "../../components/booking/BookingForm";
import BookingSummary from "../../components/booking/BookingSummary";
import Loading from "../../components/common/Loading";

const iconFor = (label) => {
  const l = label.toLowerCase();
  if (l.includes("wifi")) return Wifi;
  if (l.includes("tv")) return Tv;
  if (l.includes("fridge")) return Refrigerator;
  return Bath;
};

export default function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { search, nights, selectedRate, setSelectedRoom, setSelectedRate, addOns, setAddOns } = useBooking();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setNotFound(false);
    roomService
      .getRoom(id)
      .then((data) => mounted && setRoom(normalizeRoom(data)))
      .catch(() => mounted && setNotFound(true))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [id]);

  useEffect(() => {
    if (room) setSelectedRoom(room);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [room]);

  if (loading) return <Loading fullScreen label="Loading room" />;

  if (notFound || !room) {
    return (
      <div className="container-hiraya py-20 text-center">
        <h2 className="font-display text-3xl text-burgundy font-semibold mb-3">Room not found</h2>
        <p className="font-body text-ink/60 mb-6">This room may no longer exist.</p>
        <Link to="/rooms" className="btn-primary">Browse Rooms</Link>
      </div>
    );
  }

  const ratePlans = room.ratePlans || mockRatePlans(room.price);

  const toggleAddOn = (item) => {
    setAddOns((prev) =>
      prev.some((a) => a.name === item.name) ? prev.filter((a) => a.name !== item.name) : [...prev, item]
    );
  };

  const handleContinue = () => {
    if (!selectedRate) {
      toast.error("Please select a rate plan to continue.");
      return;
    }
    if (!isAuthenticated) {
      toast("Please sign in to complete your booking.", { icon: "🔑" });
      navigate("/login", { state: { from: { pathname: "/dashboard/book" } } });
      return;
    }
    navigate("/dashboard/book");
  };

  return (
    <div className="container-hiraya py-10">
      <Link to="/rooms" className="inline-flex items-center gap-2 font-body text-sm text-burgundy hover:text-ink mb-8">
        <ChevronLeft size={16} /> Back To Rooms
      </Link>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card-surface overflow-hidden">
            <img src={room.image} alt={room.name} className="w-full h-80 object-cover" />
            <div className="p-6">
              <h1 className="font-display text-3xl font-semibold text-burgundy mb-2">{room.name}</h1>
              <p className="flex items-center gap-1.5 text-sm font-body text-burgundy/70 mb-4">
                <Users size={16} /> Up to {room.maxGuests} guests
              </p>
              <p className="font-body text-ink/70 mb-5">{room.tagline}</p>
              <div className="flex flex-wrap gap-3">
                {(room.amenities || []).slice(0, 5).map((a) => {
                  const Icon = iconFor(a);
                  return (
                    <span
                      key={a}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-nude/50 text-xs font-body text-burgundy"
                    >
                      <Icon size={14} /> {a}
                    </span>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-burgundy mb-4">Select a Rate Plan</h2>
            <div className="space-y-4">
              {ratePlans.map((rate) => (
                <BookingForm
                  key={rate.id}
                  rate={rate}
                  nights={nights}
                  selected={selectedRate?.id === rate.id}
                  onSelect={setSelectedRate}
                />
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-burgundy mb-4">Other Services</h2>
            <div className="space-y-3">
              {[
                { name: "Upgrade / Upsell", price: 1000 },
                { name: "Wifi Access", price: 0 },
                { name: "Airport Transfer", price: 800 },
              ].map((item) => {
                const active = addOns.some((a) => a.name === item.name);
                return (
                  <div key={item.name} className="card-surface p-5 flex items-center justify-between">
                    <div>
                      <p className="font-display text-lg text-burgundy font-semibold">{item.name}</p>
                      <p className="font-body text-xs text-ink/50">
                        {item.price ? `₱${item.price.toLocaleString()}` : "Included with your stay"}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleAddOn(item)}
                      className={active ? "btn-primary text-xs px-5 py-2" : "btn-secondary text-xs px-5 py-2"}
                    >
                      {active ? "Added" : "Add"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          <BookingSummary
            search={search}
            room={room}
            rate={selectedRate}
            addOns={addOns}
            nights={nights}
            onContinue={handleContinue}
          />
        </div>
      </div>
    </div>
  );
}
