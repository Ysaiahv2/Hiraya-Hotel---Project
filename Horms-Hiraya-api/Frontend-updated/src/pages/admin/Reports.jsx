import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Download } from "lucide-react";
import { mockRevenueSeries, mockAdminReservations } from "../../data/mockAdmin";
import toast from "react-hot-toast";

export default function Reports() {
  const totalRevenue = mockRevenueSeries.reduce((s, m) => s + m.revenue, 0);
  const avgOccupancy = Math.round(
    mockRevenueSeries.reduce((s, m) => s + m.occupancy, 0) / mockRevenueSeries.length
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="font-display text-3xl font-semibold text-burgundy">Reports</h1>
        <button
          onClick={() => toast("Export will be available once the reporting API is connected.", { icon: "📄" })}
          className="btn-secondary text-sm"
        >
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="grid sm:grid-cols-3 gap-6 mb-10">
        <div className="card-surface p-6">
          <p className="font-body text-xs text-ink/50 mb-1">6-Month Revenue</p>
          <p className="font-display text-3xl font-semibold text-burgundy">₱{totalRevenue.toLocaleString()}</p>
        </div>
        <div className="card-surface p-6">
          <p className="font-body text-xs text-ink/50 mb-1">Average Occupancy</p>
          <p className="font-display text-3xl font-semibold text-burgundy">{avgOccupancy}%</p>
        </div>
        <div className="card-surface p-6">
          <p className="font-body text-xs text-ink/50 mb-1">Active Reservations</p>
          <p className="font-display text-3xl font-semibold text-burgundy">
            {mockAdminReservations.filter((r) => r.status !== "cancelled").length}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-surface p-6">
          <h2 className="font-display text-xl font-semibold text-burgundy mb-6">Revenue by Month</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={mockRevenueSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4B1D3F1a" />
              <XAxis dataKey="month" stroke="#4B1D3F" tick={{ fontSize: 12 }} />
              <YAxis stroke="#4B1D3F" tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, borderColor: "#4B1D3F30", fontFamily: "Montserrat" }} />
              <Bar dataKey="revenue" fill="#D8A7B1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card-surface p-6">
          <h2 className="font-display text-xl font-semibold text-burgundy mb-6">Occupancy Rate</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={mockRevenueSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4B1D3F1a" />
              <XAxis dataKey="month" stroke="#4B1D3F" tick={{ fontSize: 12 }} />
              <YAxis stroke="#4B1D3F" tick={{ fontSize: 12 }} unit="%" />
              <Tooltip contentStyle={{ borderRadius: 12, borderColor: "#4B1D3F30", fontFamily: "Montserrat" }} />
              <Line type="monotone" dataKey="occupancy" stroke="#4B1D3F" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
