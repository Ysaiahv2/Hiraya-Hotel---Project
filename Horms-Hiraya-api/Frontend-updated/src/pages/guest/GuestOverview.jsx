import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck2, Clock, Wallet, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { reservationService } from "../../services/reservationService";
import { mockReservations } from "../../data/mockReservations";
import { normalizeReservationList } from "../../utils/normalizeReservation";
import { useAuth } from "../../context/AuthContext";
import StatusBadge from "../../components/common/StatusBadge";
import Loading from "../../components/common/Loading";

export default function GuestOverview() {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    reservationService
      .getMyReservations()
      .then((data) => {
        if (!mounted) return;
        const list = normalizeReservationList(data);
        setReservations(list.length ? list : mockReservations);
      })
      .catch(() => mounted && setReservations(mockReservations))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <Loading label="Loading your dashboard" />;

  const upcoming = reservations.filter((r) => r.status === "confirmed").length;
  const totalSpend = reservations.reduce((sum, r) => sum + (r.total || 0), 0);

  const stats = [
    { icon: CalendarCheck2, label: "Upcoming Stays", value: upcoming },
    { icon: Clock, label: "Total Bookings", value: reservations.length },
    { icon: Wallet, label: "Total Spend", value: `₱${totalSpend.toLocaleString()}` },
  ];

  return (
    <div>
      <p className="eyebrow mb-2">Guest Portal</p>
      <h1 className="font-display text-4xl font-semibold text-burgundy mb-8">
        Welcome, {user?.first_name || "Guest"}
      </h1>

      <div className="grid sm:grid-cols-3 gap-6 mb-10">
        {stats.map(({ icon: Icon, label, value }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="card-surface p-6 flex items-center gap-4"
          >
            <div className="h-12 w-12 rounded-full bg-burgundy/10 flex items-center justify-center">
              <Icon className="text-burgundy" size={20} />
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-burgundy">{value}</p>
              <p className="font-body text-xs text-ink/50">{label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl font-semibold text-burgundy">Recent Reservations</h2>
        <Link to="/dashboard/reservations" className="btn-ghost text-sm flex items-center gap-1">
          View all <ArrowRight size={14} />
        </Link>
      </div>

      <div className="space-y-4">
        {reservations.slice(0, 3).map((r) => (
          <div key={r.id} className="card-surface p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-display text-lg text-burgundy font-semibold">{r.room}</p>
              <p className="font-body text-xs text-ink/50">
                {r.checkIn} → {r.checkOut} · {r.guests}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p className="font-body text-sm font-semibold text-burgundy">
                {r.total != null ? `₱${r.total.toLocaleString()}` : "—"}
              </p>
              <StatusBadge status={r.status} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 card-surface p-8 bg-burgundy text-nude flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-semibold">Ready for your next stay?</h3>
          <p className="font-body text-sm text-nude/70">Browse our rooms and reserve your favorite suite.</p>
        </div>
        <Link to="/rooms" className="btn-secondary !border-nude !text-nude hover:!bg-nude hover:!text-burgundy">
          Book a Room
        </Link>
      </div>
    </div>
  );
}
