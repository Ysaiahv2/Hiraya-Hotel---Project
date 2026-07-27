import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { reservationService } from "../../services/reservationService";
import { normalizeAdminReservationList } from "../../utils/normalizeReservation";
import { mockAdminReservations } from "../../data/mockAdmin";
import useResource from "../../hooks/useResource";
import Table from "../../components/common/Table";
import StatusBadge from "../../components/common/StatusBadge";
import SearchBar from "../../components/common/SearchBar";
import Filters from "../../components/common/Filters";
import Loading from "../../components/common/Loading";

// UI value -> exact backend enum string (see app/models.py ReservationStatus)
const STATUS_OPTIONS = [
  { label: "Pending", value: "Pending" },
  { label: "Confirmed", value: "Confirmed" },
  { label: "Checked In", value: "Checked In" },
  { label: "Checked Out", value: "Checked Out" },
  { label: "Cancelled", value: "Cancelled" },
];

const fetchReservations = () => reservationService.getReservations().then(normalizeAdminReservationList);

export default function ManageReservations() {
  const { data: reservations, setData: setReservations, loading } = useResource(fetchReservations, mockAdminReservations);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState({});

  const filtered = useMemo(
    () =>
      reservations.filter((r) => {
        const matchesQuery = `${r.id} ${r.guest} ${r.room}`.toLowerCase().includes(query.toLowerCase());
        const matchesStatus = !statusFilter.status || r.status === statusFilter.status.toLowerCase().replace(/\s+/g, "-");
        return matchesQuery && matchesStatus;
      }),
    [reservations, query, statusFilter]
  );

  const updateStatus = async (reservation, backendStatus) => {
    try {
      await reservationService.updateReservation(reservation.raw?.reservation_id ?? reservation.id, { status: backendStatus });
      const uiStatus = backendStatus.toLowerCase().replace(/\s+/g, "-");
      setReservations((prev) => prev.map((r) => (r.id === reservation.id ? { ...r, status: uiStatus } : r)));
      toast.success(`${reservation.id} marked as ${backendStatus}.`);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't update this reservation's status.");
    }
  };

  const columns = [
    { key: "id", label: "Reservation" },
    { key: "guest", label: "Guest" },
    { key: "room", label: "Room" },
    { key: "checkIn", label: "Check-In" },
    { key: "checkOut", label: "Check-Out" },
    {
      key: "status",
      label: "Status",
      render: (r) => (
        <select
          value={STATUS_OPTIONS.find((o) => o.value.toLowerCase().replace(/\s+/g, "-") === r.status)?.value || ""}
          onChange={(e) => updateStatus(r, e.target.value)}
          className="text-xs font-body rounded-full border border-burgundy/20 px-3 py-1.5 bg-white"
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ),
    },
    { key: "badge", label: "", render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-3xl font-semibold text-burgundy">Manage Reservations</h1>
        <SearchBar value={query} onChange={setQuery} placeholder="Search guest, room, ID…" />
      </div>

      <div className="mb-6">
        <Filters
          filters={[{ key: "status", label: "Status", type: "select", options: STATUS_OPTIONS }]}
          values={statusFilter}
          onChange={(k, v) => setStatusFilter((s) => ({ ...s, [k]: v }))}
        />
      </div>

      {loading ? <Loading label="Loading reservations" /> : <Table columns={columns} rows={filtered} />}
    </div>
  );
}
