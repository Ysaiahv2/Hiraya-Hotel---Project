import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { XCircle } from "lucide-react";
import { reservationService } from "../../services/reservationService";
import { mockReservations } from "../../data/mockReservations";
import { normalizeReservationList } from "../../utils/normalizeReservation";
import Table from "../../components/common/Table";
import StatusBadge from "../../components/common/StatusBadge";
import SearchBar from "../../components/common/SearchBar";
import Pagination from "../../components/common/Pagination";
import Loading from "../../components/common/Loading";
import Modal from "../../components/common/Modal";

const PAGE_SIZE = 5;
const CANCELLABLE = ["pending", "confirmed"];

export default function ReservationHistory() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [cancelling, setCancelling] = useState(null);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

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

  const filtered = useMemo(
    () =>
      reservations.filter((r) =>
        `${r.id} ${r.room}`.toLowerCase().includes(query.toLowerCase())
      ),
    [reservations, query]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const confirmCancel = async () => {
    if (!cancelling) return;
    setSubmitting(true);
    try {
      const reservationId = cancelling.raw?.reservation_id ?? cancelling.id;
      await reservationService.cancelReservation(reservationId, reason);
      setReservations((prev) => prev.map((r) => (r.id === cancelling.id ? { ...r, status: "cancelled" } : r)));
      toast.success(`${cancelling.id} has been cancelled.`);
      setCancelling(null);
      setReason("");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't cancel this reservation.");
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    { key: "id", label: "Reservation" },
    { key: "room", label: "Room" },
    { key: "checkIn", label: "Check-In" },
    { key: "checkOut", label: "Check-Out" },
    { key: "guests", label: "Guests" },
    { key: "total", label: "Total", render: (r) => (r.total != null ? `₱${r.total.toLocaleString()}` : "—") },
    { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
    {
      key: "actions",
      label: "",
      render: (r) =>
        CANCELLABLE.includes(r.status) ? (
          <button
            onClick={() => setCancelling(r)}
            className="flex items-center gap-1.5 text-xs text-rose-700 hover:text-rose-900 font-body"
          >
            <XCircle size={14} /> Cancel
          </button>
        ) : (
          <span className="text-xs text-ink/30 font-body">—</span>
        ),
    },
  ];

  if (loading) return <Loading label="Loading reservations" />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-3xl font-semibold text-burgundy">Reservation History</h1>
        <div className="w-full sm:w-72">
          <SearchBar value={query} onChange={(v) => { setQuery(v); setPage(1); }} placeholder="Search reservation or room…" />
        </div>
      </div>

      <Table columns={columns} rows={pageRows} rowKey="id" emptyMessage="You have no reservations yet." />
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      <Modal isOpen={!!cancelling} onClose={() => setCancelling(null)} title="Cancel Reservation">
        {cancelling && (
          <div className="space-y-4">
            <p className="font-body text-sm text-ink/70">
              Cancel <span className="font-semibold text-burgundy">{cancelling.id}</span> for{" "}
              <span className="font-semibold">{cancelling.room}</span>? This can't be undone.
            </p>
            <div>
              <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">
                Reason (optional)
              </label>
              <textarea
                rows={3}
                className="input-field resize-none"
                placeholder="Change of plans, found another option, etc."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setCancelling(null)} className="btn-secondary flex-1">
                Keep Reservation
              </button>
              <button onClick={confirmCancel} disabled={submitting} className="btn-primary flex-1 !bg-rose-700 hover:!bg-rose-900">
                {submitting ? "Cancelling…" : "Confirm Cancel"}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
