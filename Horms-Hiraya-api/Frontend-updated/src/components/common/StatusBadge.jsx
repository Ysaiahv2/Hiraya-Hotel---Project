const STYLES = {
  confirmed: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  cancelled: "bg-rose-200 text-rose-800",
  completed: "bg-burgundy/10 text-burgundy",
  "checked-in": "bg-sky-100 text-sky-700",
  "checked-out": "bg-stone-200 text-stone-700",
  paid: "bg-emerald-100 text-emerald-700",
  refunded: "bg-stone-200 text-stone-700",
  failed: "bg-rose-200 text-rose-800",
};

export default function StatusBadge({ status }) {
  const key = String(status || "").toLowerCase();
  const style = STYLES[key] || "bg-nude text-burgundy";
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize ${style}`}>
      {status || "—"}
    </span>
  );
}
