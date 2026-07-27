export default function BookingSummary({ search, room, rate, addOns = [], nights, onContinue, continueLabel = "Continue" }) {
  const roomTotal = rate ? rate.price * nights : 0;
  const addOnsTotal = addOns.reduce((sum, a) => sum + a.price, 0);
  const total = roomTotal + addOnsTotal;

  const checkInDate = new Date(search.checkIn);
  const checkOutDate = new Date(search.checkOut);
  const fmt = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const dayName = (d) => d.toLocaleDateString("en-US", { weekday: "long" });

  return (
    <div className="card-surface p-6 sticky top-24">
      <h3 className="font-display text-2xl font-semibold text-burgundy mb-4">My Booking</h3>

      <div className="bg-nude/40 rounded-xl px-4 py-3 mb-4">
        <p className="font-body text-xs font-semibold text-burgundy">
          {nights} night{nights > 1 ? "s" : ""}
        </p>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="font-display text-2xl text-burgundy font-semibold">{fmt(checkInDate)}</p>
          <p className="font-body text-xs text-ink/60">{dayName(checkInDate)}<br />from 2:00 PM</p>
        </div>
        <span className="text-burgundy/40">—</span>
        <div className="text-right">
          <p className="font-display text-2xl text-burgundy font-semibold">{fmt(checkOutDate)}</p>
          <p className="font-body text-xs text-ink/60">{dayName(checkOutDate)}<br />till 12:00 PM</p>
        </div>
      </div>

      {room && (
        <div className="border-t border-burgundy/10 pt-4 mb-4">
          <p className="font-body text-xs font-semibold text-burgundy uppercase tracking-wide mb-2">
            Room: {room.name}
          </p>
          {rate && (
            <div className="flex justify-between font-body text-sm text-ink/80">
              <span>{rate.name}</span>
              <span>₱{roomTotal.toLocaleString()}</span>
            </div>
          )}
        </div>
      )}

      {addOns.length > 0 && (
        <div className="border-t border-burgundy/10 pt-4 mb-4 space-y-1.5">
          <p className="font-body text-xs font-semibold text-burgundy uppercase tracking-wide mb-2">Services</p>
          {addOns.map((a) => (
            <div key={a.name} className="flex justify-between font-body text-sm text-ink/80">
              <span>{a.name}</span>
              <span>{a.price ? `₱${a.price.toLocaleString()}` : "Included"}</span>
            </div>
          ))}
        </div>
      )}

      <div className="border-t border-burgundy/10 pt-4 flex items-center justify-between">
        <span className="font-display text-xl font-semibold text-burgundy">Total</span>
        <span className="font-display text-2xl font-semibold text-burgundy">₱{total.toLocaleString()}</span>
      </div>

      {onContinue && (
        <button onClick={onContinue} className="btn-primary w-full mt-6">
          {continueLabel}
        </button>
      )}
    </div>
  );
}
