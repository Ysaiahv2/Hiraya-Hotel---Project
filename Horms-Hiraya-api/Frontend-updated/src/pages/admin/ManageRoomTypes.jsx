import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";
import roomService from "../../services/roomService";
import { mockRoomTypes } from "../../data/mockAdmin";
import useResource from "../../hooks/useResource";
import Table from "../../components/common/Table";
import SearchBar from "../../components/common/SearchBar";
import Modal from "../../components/common/Modal";
import Loading from "../../components/common/Loading";

export default function ManageRoomTypes() {
  const { data: types, setData: setTypes, loading } = useResource(roomService.getRoomTypes, mockRoomTypes);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const filtered = useMemo(
    () => types.filter((t) => t.name.toLowerCase().includes(query.toLowerCase())),
    [types, query]
  );

  const openCreate = () => {
    setEditing(null);
    reset({ name: "", description: "", capacity: 1, bed_type: "" });
    setModalOpen(true);
  };

  const openEdit = (t) => {
    setEditing(t);
    reset({
      name: t.name,
      description: t.description || "",
      capacity: t.capacity,
      bed_type: t.bed_type,
    });
    setModalOpen(true);
  };

  const onDelete = async (t) => {
    try {
      await roomService.deleteRoomType(t.room_type_id);
      setTypes((prev) => prev.filter((x) => x.room_type_id !== t.room_type_id));
      toast.success(`${t.name} removed.`);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't delete this room type.");
    }
  };

  const onSubmit = async (formData) => {
    const payload = {
      name: formData.name,
      description: formData.description || null,
      capacity: Number(formData.capacity),
      bed_type: formData.bed_type,
    };
    try {
      if (editing) {
        const updated = await roomService.updateRoomType(editing.room_type_id, payload);
        setTypes((prev) => prev.map((t) => (t.room_type_id === editing.room_type_id ? { ...t, ...updated } : t)));
      } else {
        const created = await roomService.createRoomType(payload);
        setTypes((prev) => [...prev, created]);
      }
      toast.success(editing ? "Room type updated." : "Room type added.");
      setModalOpen(false);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't save this room type.");
    }
  };

  const columns = [
    { key: "name", label: "Room Type" },
    { key: "bed_type", label: "Bed Type" },
    { key: "capacity", label: "Max Guests" },
    { key: "description", label: "Description", render: (t) => t.description || <span className="text-ink/30">—</span> },
    {
      key: "actions",
      label: "Actions",
      render: (t) => (
        <div className="flex gap-3">
          <button onClick={() => openEdit(t)} className="text-burgundy hover:text-ink"><Pencil size={16} /></button>
          <button onClick={() => onDelete(t)} className="text-rose-700 hover:text-rose-900"><Trash2 size={16} /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-3xl font-semibold text-burgundy">Manage Room Types</h1>
        <div className="flex items-center gap-3">
          <SearchBar value={query} onChange={setQuery} placeholder="Search room type…" />
          <button onClick={openCreate} className="btn-primary text-sm whitespace-nowrap">
            <Plus size={16} /> Add Type
          </button>
        </div>
      </div>

      {loading ? <Loading label="Loading room types" /> : <Table columns={columns} rows={filtered} rowKey="room_type_id" />}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Room Type" : "Add Room Type"}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Name</label>
            <input className="input-field" {...register("name", { required: "Required" })} />
            {errors.name && <p className="text-xs text-rose-700 mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Description</label>
            <textarea rows={3} className="input-field resize-none" {...register("description")} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Max Guests</label>
              <input type="number" className="input-field" {...register("capacity", { required: "Required" })} />
            </div>
            <div>
              <label className="font-body text-xs font-semibold text-burgundy/70 mb-1.5 block">Bed Type</label>
              <input className="input-field" placeholder="King, Twin, Single…" {...register("bed_type", { required: "Required" })} />
            </div>
          </div>
          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? "Saving…" : editing ? "Save Changes" : "Add Room Type"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
