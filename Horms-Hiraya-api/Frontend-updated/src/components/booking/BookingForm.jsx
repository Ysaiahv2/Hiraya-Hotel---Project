import { Info } from "lucide-react";

export default function BookingForm({ rate, nights, onSelect, selected }) {
  const total = rate.price * nights;

  return (
    <div className={`card-surface p-6 transition-shadow ${selected ? "ring-2 ring-burgundy" : ""}`}>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h4 className="font-display text-xl font-semibold text-burgundy">{rate.name}</h4>
          <ul className="mt-3 space-y-1.5 font-body text-sm text-burgundy/80">
            {rate.perks.map((perk) => (
              <li key={perk} className="underline decoration-rose underline-offset-4 w-fit">
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <div className="text-right shrink-0">
          <p className="font-body text-xs text-ink/50">Price for {nights} night{nights > 1 ? "s" : ""}</p>
          <p className="font-display text-2xl font-semibold text-burgundy flex items-center justify-end gap-1.5">
            ₱{total.toLocaleString()}
            <Info size={14} className="text-burgundy/40" />
          </p>
          <button onClick={() => onSelect(rate)} className="btn-primary mt-3 text-xs px-6 py-2.5">
            {selected ? "Selected" : "Select"}
          </button>
        </div>
      </div>
    </div>
  );
}
