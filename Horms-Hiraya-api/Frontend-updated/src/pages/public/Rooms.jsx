import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import RoomSearchBar from "../../components/booking/RoomSearchBar";
import RoomCard from "../../components/rooms/RoomCard";
import Filters from "../../components/common/Filters";
import Loading from "../../components/common/Loading";
import useRooms from "../../hooks/useRooms";

const filterConfig = [
  {
    key: "bed",
    label: "Bed preference",
    type: "select",
    options: [
      { label: "Single Bed", value: "single" },
      { label: "King Bed", value: "king" },
      { label: "Twin Beds", value: "twin" },
    ],
  },
  { key: "garden", label: "Garden View", type: "toggle" },
  { key: "balcony", label: "Balcony", type: "toggle" },
];

export default function Rooms() {
  const { rooms, loading } = useRooms();
  const [values, setValues] = useState({});

  const visibleRooms = useMemo(() => rooms, [rooms]);

  return (
    <div className="container-hiraya py-12">
      <RoomSearchBar />

      <div className="text-center mt-14 mb-8">
        <p className="eyebrow mb-3">Select Rooms</p>
        <h1 className="section-heading">Find your perfect stay</h1>
      </div>

      <div className="mb-10">
        <Filters filters={filterConfig} values={values} onChange={(k, v) => setValues((s) => ({ ...s, [k]: v }))} />
      </div>

      {loading ? (
        <Loading label="Loading rooms" />
      ) : (
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.05 } } }}
        >
          {visibleRooms.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
