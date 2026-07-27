import { Outlet } from "react-router-dom";
import { LayoutDashboard, BedDouble, Layers, CalendarCheck2, Users, CreditCard, BarChart3, LogOut, ShieldPlus } from "lucide-react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAuth } from "../../context/AuthContext";

const items = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/rooms", label: "Manage Rooms", icon: BedDouble },
  { to: "/admin/room-types", label: "Room Types", icon: Layers },
  { to: "/admin/reservations", label: "Reservations", icon: CalendarCheck2 },
  { to: "/admin/guests", label: "Guests", icon: Users },
  { to: "/admin/payments", label: "Payments", icon: CreditCard },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
  { to: "/admin/admins", label: "Manage Admins", icon: ShieldPlus },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-cream">
      <Sidebar items={items} title="Admin Console" />
      <div className="flex-1 min-w-0">
        <header className="flex items-center justify-between px-6 lg:px-10 py-5 border-b border-burgundy/10 bg-white">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1 className="font-display text-2xl text-burgundy">{user?.first_name || "Administrator"}</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/" className="btn-ghost text-sm">View Site</Link>
            <button onClick={logout} className="flex items-center gap-2 text-burgundy font-body text-sm hover:text-ink">
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </header>
        <main className="p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
