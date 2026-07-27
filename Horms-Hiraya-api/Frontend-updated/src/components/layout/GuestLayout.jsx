import { Outlet } from "react-router-dom";
import { LayoutDashboard, CalendarPlus, History, UserCircle } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

const items = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/book", label: "Book a Room", icon: CalendarPlus },
  { to: "/dashboard/reservations", label: "Reservation History", icon: History },
  { to: "/dashboard/profile", label: "Profile", icon: UserCircle },
];

export default function GuestLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <div className="flex-1 container-hiraya py-8 flex flex-col lg:flex-row gap-6">
        <Sidebar items={items} title="Guest Portal" />
        <div className="flex-1 min-w-0">
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
}
