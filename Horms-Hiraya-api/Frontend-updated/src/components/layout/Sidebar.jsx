import { NavLink } from "react-router-dom";

/**
 * items: [{ to, label, icon: LucideIcon }]
 */
export default function Sidebar({ items, title }) {
  return (
    <aside className="w-full lg:w-64 shrink-0 bg-burgundy text-nude lg:min-h-[calc(100vh-0px)] lg:rounded-r-2xl lg:rounded-l-none rounded-2xl">
      <div className="px-6 py-8">
        <p className="font-logo text-lg tracking-wide">HIRAYA</p>
        <p className="font-body text-[10px] tracking-[0.3em] text-nude/60 mt-1">{title}</p>
      </div>
      <nav className="flex lg:flex-col gap-1 px-3 pb-8 overflow-x-auto lg:overflow-visible">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl font-body text-sm whitespace-nowrap transition-colors ${
                isActive ? "bg-nude text-burgundy font-semibold" : "text-nude/80 hover:bg-white/10"
              }`
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
