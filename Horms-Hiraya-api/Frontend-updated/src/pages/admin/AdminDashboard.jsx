import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BedDouble, CalendarCheck2, Users, Wallet } from "lucide-react";
import roomService from "../../services/roomService";
import { reservationService, reportService } from "../../services/reservationService";
import { normalizeRoomList } from "../../utils/normalizeRoom";
import { normalizeAdminReservationList } from "../../utils/normalizeReservation";
import { mockAdminReservations, mockAdminRooms } from "../../data/mockAdmin";
import StatusBadge from "../../components/common/StatusBadge";
import Loading from "../../components/common/Loading";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.allSettled([
      reportService.getOverview(),
      roomService.getRooms(),
      reservationService.getReservations(),
    ]).then(([statsRes, roomsRes, reservationsRes]) => {
      if (!mounted) return;
      setStats(statsRes.status === "fulfilled" ? statsRes.value : null);
      setRooms(roomsRes.status === "fulfilled" ? normalizeRoomList(roomsRes.value) : mockAdminRooms);
      setReservations(
        reservationsRes.status === "fulfilled"
          ? normalizeAdminReservationList(reservationsRes.value)
          : mockAdminReservations
      );
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <Loading fullScreen label="Loading dashboard" />;

  const occupied = rooms.filter((r) => r.status === "Occupied" || r.status === "Reserved").length;

  const kpis = [
    { icon: BedDouble, label: "Rooms In Use", value: stats ? `${occupied}/${stats.total_rooms}` : `${occupied}/${rooms.length}` },
    { icon: CalendarCheck2, label: "Active Reservations", value: stats?.active_reservations ?? "—" },
    { icon: Users, label: "Registered Guests", value: stats?.total_guests ?? "—" },
    { icon: Wallet, label: "Total Revenue (Paid)", value: stats ? `₱${stats.total_revenue.toLocaleString()}` : "—" },
  ];

  const statusCounts = ["Available", "Occupied", "Reserved", "Maintenance"].map((status) => ({
    status,
    count: rooms.filter((r) => r.status === status).length,
  }));

  return (
    <div>
      {!stats && (
        <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 font-body text-sm text-amber-800">
          Couldn't reach <code>/reports/overview</code> — showing what we could load locally instead.
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {kpis.map(({ icon: Icon, label, value }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="card-surface p-6"
          >
            <div className="h-11 w-11 rounded-full bg-burgundy/10 flex items-center justify-center mb-4">
              <Icon className="text-burgundy" size={19} />
            </div>
            <p className="font-display text-2xl font-semibold text-burgundy">{value}</p>
            <p className="font-body text-xs text-ink/50">{label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        <div className="lg:col-span-2 card-surface p-6">
          <h2 className="font-display text-2xl font-semibold text-burgundy mb-2">Pending Payments</h2>
          <p className="font-body text-sm text-ink/60 mb-6">
            {stats ? `${stats.pending_payments} payment(s) awaiting confirmation.` : "—"}
          </p>
          <p className="font-body text-xs text-ink/40">
            A revenue-over-time endpoint isn't implemented on the backend yet — only the current
            snapshot totals above are real. Add a time-series report if you want a trend chart here.
          </p>
        </div>

        <div className="card-surface p-6">
          <h2 className="font-display text-2xl font-semibold text-burgundy mb-6">Room Status</h2>
          <div className="space-y-4">
            {statusCounts.map(({ status, count }) => {
              const pct = rooms.length ? Math.round((count / rooms.length) * 100) : 0;
              return (
                <div key={status}>
                  <div className="flex justify-between text-xs font-body mb-1.5">
                    <span className="text-burgundy/70">{status}</span>
                    <span className="text-burgundy/50">{count} rooms</span>
                  </div>
                  <div className="h-2 rounded-full bg-nude/50 overflow-hidden">
                    <div className="h-full bg-burgundy rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card-surface p-6">
        <h2 className="font-display text-2xl font-semibold text-burgundy mb-6">Latest Reservations</h2>
        <div className="space-y-3">
          {reservations.slice(0, 5).map((r) => (
            <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-burgundy/10 last:border-0">
              <div>
                <p className="font-body text-sm font-semibold text-burgundy">{r.guest}</p>
                <p className="font-body text-xs text-ink/50">{r.room} · {r.checkIn} → {r.checkOut}</p>
              </div>
              <StatusBadge status={r.status} />
            </div>
          ))}
          {reservations.length === 0 && (
            <p className="font-body text-sm text-ink/50 py-4">No reservations yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
