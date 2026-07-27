import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// NOTE: this used to let guests add multiple "rooms" with their own
// adults/children counts, but the backend only ever books ONE physical
// room per reservation (see reservations_router.py) — extra "rooms" here
// never turned into extra bookings, they just fed into a combined guest
// count. That was misleading, so this now manages a single guest count
// for the one room that actually gets booked. `rooms` is kept as a
// single-item array in BookingContext so the rest of the app (which reads
// search.rooms) doesn't need to change shape.
export default function GuestSelector({ rooms, onChange }) {
  const [open, setOpen] = useState(false);
  const room = rooms[0] ?? { adults: 1, children: 0 };

  const updateGuest = (field, delta) => {
    const next = { ...room, [field]: Math.max(field === "adults" ? 1 : 0, room[field] + delta) };
    onChange([next]);
  };

  const summary = `${room.adults + room.children} guest${room.adults + room.children > 1 ? "s" : ""}`;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="input-field text-left flex items-center justify-between"
      >
        <span>
          <span className="block text-[11px] text-burgundy/60 font-semibold">Guest</span>
          {summary}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute z-30 mt-2 w-72 bg-cream rounded-xl2 shadow-soft border border-burgundy/10 p-5"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-body text-sm text-ink/70">Adults</span>
                <Stepper value={room.adults} onDec={() => updateGuest("adults", -1)} onInc={() => updateGuest("adults", 1)} />
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-sm text-ink/70">Child under 12</span>
                <Stepper value={room.children} onDec={() => updateGuest("children", -1)} onInc={() => updateGuest("children", 1)} />
              </div>
            </div>
            <div className="flex justify-end pt-5 mt-4 border-t border-burgundy/10">
              <button onClick={() => setOpen(false)} className="btn-primary text-sm px-6 py-2.5">Done</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Stepper({ value, onDec, onInc }) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onDec}
        className="h-7 w-7 rounded-full border border-burgundy/30 text-burgundy flex items-center justify-center hover:bg-burgundy hover:text-nude transition-colors"
      >
        <Minus size={12} />
      </button>
      <span className="w-4 text-center font-body text-sm">{value}</span>
      <button
        onClick={onInc}
        className="h-7 w-7 rounded-full border border-burgundy/30 text-burgundy flex items-center justify-center hover:bg-burgundy hover:text-nude transition-colors"
      >
        <Plus size={12} />
      </button>
    </div>
  );
}
