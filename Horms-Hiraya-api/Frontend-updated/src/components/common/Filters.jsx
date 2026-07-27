import { ChevronDown } from "lucide-react";

/**
 * filters: [{ key, label, type: 'select' | 'toggle', options?: [{label,value}] }]
 * values: { [key]: value }
 */
export default function Filters({ filters, values, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-full sm:rounded-2xl border border-burgundy/20 bg-white/70 px-3 py-3">
      {filters.map((f) => {
        const active = values[f.key];
        if (f.type === "toggle") {
          return (
            <button
              key={f.key}
              onClick={() => onChange(f.key, !active)}
              className={`px-5 py-2.5 rounded-full text-sm font-body font-medium transition-colors ${
                active ? "bg-burgundy text-nude" : "bg-nude/60 text-burgundy hover:bg-nude"
              }`}
            >
              {f.label}
            </button>
          );
        }
        return (
          <div key={f.key} className="relative">
            <select
              value={active || ""}
              onChange={(e) => onChange(f.key, e.target.value)}
              className="appearance-none px-5 py-2.5 pr-9 rounded-full text-sm font-body font-medium bg-nude/60 text-burgundy cursor-pointer focus:outline-none focus:ring-1 focus:ring-burgundy"
            >
              <option value="">{f.label}</option>
              {f.options?.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-burgundy pointer-events-none" />
          </div>
        );
      })}
    </div>
  );
}
