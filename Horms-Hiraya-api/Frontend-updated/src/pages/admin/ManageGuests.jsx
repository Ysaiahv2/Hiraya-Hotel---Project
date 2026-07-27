import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Eye, UserX, UserCheck } from "lucide-react";
import { guestService } from "../../services/reservationService";
import { normalizeGuestList } from "../../utils/normalizeGuest";
import { mockGuests } from "../../data/mockAdmin";
import useResource from "../../hooks/useResource";
import Table from "../../components/common/Table";
import StatusBadge from "../../components/common/StatusBadge";
import SearchBar from "../../components/common/SearchBar";
import Modal from "../../components/common/Modal";
import Loading from "../../components/common/Loading";

const fetchGuests = () => guestService.getGuests().then(normalizeGuestList);

export default function ManageGuests() {
  const { data: guests, setData: setGuests, loading } = useResource(fetchGuests, mockGuests);
  const [query, setQuery] = useState("");
  const [viewing, setViewing] = useState(null);

  const filtered = useMemo(
    () => guests.filter((g) => `${g.name} ${g.email}`.toLowerCase().includes(query.toLowerCase())),
    [guests, query]
  );

  const toggleStatus = async (guest) => {
    try {
      if (guest.status === "active") {
        await guestService.deactivateGuest(guest.id);
        setGuests((prev) => prev.map((g) => (g.id === guest.id ? { ...g, status: "inactive" } : g)));
        toast.success(`${guest.name} deactivated.`);
      } else {
        await guestService.reactivateGuest(guest.id);
        setGuests((prev) => prev.map((g) => (g.id === guest.id ? { ...g, status: "active" } : g)));
        toast.success(`${guest.name} reactivated.`);
      }
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't update this guest's status.");
    }
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "joined", label: "Member Since" },
    { key: "status", label: "Status", render: (g) => <StatusBadge status={g.status} /> },
    {
      key: "actions",
      label: "Actions",
      render: (g) => (
        <div className="flex gap-3">
          <button onClick={() => setViewing(g)} className="text-burgundy hover:text-ink" title="View details">
            <Eye size={16} />
          </button>
          <button
            onClick={() => toggleStatus(g)}
            className={g.status === "active" ? "text-rose-700 hover:text-rose-900" : "text-emerald-700 hover:text-emerald-900"}
            title={g.status === "active" ? "Deactivate" : "Reactivate"}
          >
            {g.status === "active" ? <UserX size={16} /> : <UserCheck size={16} />}
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-3xl font-semibold text-burgundy">Manage Guests</h1>
        <SearchBar value={query} onChange={setQuery} placeholder="Search guest name or email…" />
      </div>

      {loading ? <Loading label="Loading guests" /> : <Table columns={columns} rows={filtered} />}

      <Modal isOpen={!!viewing} onClose={() => setViewing(null)} title="Guest Details">
        {viewing && (
          <div className="space-y-3 font-body text-sm text-ink/80">
            <p><span className="font-semibold text-burgundy">Name:</span> {viewing.name}</p>
            <p><span className="font-semibold text-burgundy">Email:</span> {viewing.email}</p>
            <p><span className="font-semibold text-burgundy">Phone:</span> {viewing.phone}</p>
            <p><span className="font-semibold text-burgundy">Member Since:</span> {viewing.joined}</p>
            <p><span className="font-semibold text-burgundy">Status:</span> <StatusBadge status={viewing.status} /></p>
          </div>
        )}
      </Modal>
    </div>
  );
}
