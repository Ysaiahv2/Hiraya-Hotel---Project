import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import { motion } from "framer-motion";

export default function RoomCard({ room, index = 0 }) {
  const { id, name, image, maxGuests, price, tagline } = room;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="card-surface overflow-hidden group flex flex-col"
    >
      <div className="overflow-hidden h-56">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-2xl font-semibold text-burgundy mb-1">{name}</h3>
        <p className="flex items-center gap-1.5 text-xs font-body text-burgundy/60 mb-3">
          <Users size={14} /> Up to {maxGuests} guest{maxGuests > 1 ? "s" : ""}
        </p>
        {tagline && <p className="font-body text-sm text-ink/60 mb-5 line-clamp-2">{tagline}</p>}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-burgundy/10">
          <p className="font-display text-xl text-burgundy font-semibold">
            ₱{Number(price).toLocaleString()}
            <span className="font-body text-xs text-ink/50 font-normal"> /night</span>
          </p>
          <Link to={`/rooms/${id}`} className="btn-secondary text-xs px-5 py-2.5">
            Select
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
