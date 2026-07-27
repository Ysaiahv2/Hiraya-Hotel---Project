import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";
import roomService from "../../services/roomService";
import { normalizeRoomList } from "../../utils/normalizeRoom";
import { mockAdminRooms } from "../../data/mockAdmin";
import useResource from "../../hooks/useResource";
import Table from "../../components/common/Table";
import StatusBadge from "../../components/common/StatusBadge";
import SearchBar from "../../components/common/SearchBar";
import Modal from "../../components/common/Modal";
import Loading from "../../components/common/Loading";

const STATUS_OPTIONS = ["Available", "Occupied", "Reserved", "Maintenance"];

const fetchRooms = () => roomService.getRooms().then(normalizeRoomList);

export default function ManageRooms() {
  const { data: rooms, setData: setRooms, loading } = useResource(fetchRooms, mockAdminRooms);
  const [roomTypes, setRoomTypes] = useState([]);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    roomService.getRoomTypes().then(setRoomTypes).catch(() => setRoomTypes([]));
  }, []);

  const filtered = useMemo(
    () => rooms.filter((r) => `${r.roomNumber} ${r.name}`.toLowerCase().includes(query.toLowerCase())),
    [rooms, query]
  );

  const openCreate = () => {
    setEditing(null);
    reset({
      room_number: "",
      room_type_id: roomTypes[0]?.room_type_id || "",
      price_per_night: roomTypes[0]?.base_price || "",
      status: "Available",
    });
    setModalOpen(true);
  };

  const openEdit = (room) => {
    setEditing(room);
    reset({
      room_number: room.roomNumber,
      room_type_id: room.roomTypeId,
      price_per_night: room.price,
      status: room.status,
    });
    setModalOpen(true);
  };

  const onDelete = async (room) => {
    try {
      await roomService.deleteRoom(room.id);
      setRooms((prev) => prev.filter((r) => r.id !== room.id));
      toast.success(`Room ${room.roomNumber} removed.`);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't delete this room.");
    }
  };

  const onSubmit = async (formData) => {
    const payload = {
      room_number: formData.room_number,
      room_type_id: Number(formData.room_type_id),
      price_per_night: Number(formData.price_per_night),
      status: formData.status,
    };
    try {
      if (editing) {
        const updated = await roomService.updateRoom(editing.id, payload);
        setRooms((prev) => prev.map((r) => (r.id === editing.id ? { ...r, ...updated } : r)));
      } else {
        await roomService.createRoom(payload);
        const refreshed = await fetchRooms();
        setRooms(refreshed);
      }
      toast.success(editing ? "Room updated." : "Room added.");
      setModalOpen(false);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't save this room.");
    }
  };

  const columns = [
    { key: "roomNumber", label: "Room No." },
    { key: "name", label: "Room Type" },
    { key: "price", label: "Rate / Night", render: (r) => `₱${Number(r.price).toLocaleString()}` },
    { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status?.toLowerCase()} /> },
    {
      key: "actions",
      label: "Actions",
      render: (r) => (
        <div className="flex gap-3">
          <button onClick={() => openEdit(r)} className="text-burgundy hover:text-ink"><Pencil size={16} /></button>
          <button onClick={() => onDelete(r)} className="text-rose-700 hover:text-rose-900"><Trash2 size={16} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-3xl font-semibold text-burgundy">Manage Rooms</h1>
        <div className="flex items-center gap-3">
          <SearchBar value={query} onChange={setQuery} placeholder="Search room…" />
          <button onClick={openCreate} className="btn-primary text-sm whitespace-nowrap">
            <Plus size={16} /> Add Room
          </button>
        </div>
      </div>

      {loading ? <Loading label="Loading rooms" /> : <Table columns={columns} rows={filtered} rowKey="id" />}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Room" : "Add Room"}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Room No.</label>
            <input className="input-field" {...register("room_number", { required: "Required" })} />
            {errors.room_number && <p className="text-xs text-rose-700 mt-1">{errors.room_number.message}</p>}
          </div>

          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Room Type</label>
            <select className="input-field" {...register("room_type_id", { required: "Required" })}>
              {roomTypes.map((t) => (
                <option key={t.room_type_id} value={t.room_type_id}>{t.name}</option>
              ))}
            </select>
            {roomTypes.length === 0 && (
              <p className="text-xs text-amber-700 mt-1">
                No room types found — create one under Manage Room Types first.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Rate / Night</label>
              <input type="number" step="0.01" className="input-field" {...register("price_per_night", { required: "Required" })} />
            </div>
            <div>
              <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Status</label>
              <select className="input-field" {...register("status")}>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? "Saving…" : editing ? "Save Changes" : "Add Room"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
