import React, { useEffect, useState } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from "recharts";
import api from "../api/axios";
import StatCard from "../components/StatCard";

const COLORS = ["#dc00f9", "#21d4fd", "#b721ff", "#f97316", "#22c55e", "#eab308"];

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then((res) => setData(res.data));
  }, []);

  if (!data) return <p className="text-gray-400">Loading dashboard...</p>;

  const { summary, charts } = data;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-white">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Contact Messages" value={summary.contactsCount} icon="✉️" />
        <StatCard label="Bookings" value={summary.consultationsCount} icon="📅" />
        <StatCard label="Clients" value={summary.clientsCount} icon="👤" />
        <StatCard label="Approved Reviews" value={summary.reviewsCount} icon="⭐" />
        <StatCard label="Pending Payments" value={summary.pendingPayments} icon="⏳" />
        <StatCard label="Revenue Verified" value={`Rs. ${summary.totalRevenueCollected}`} icon="💰" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-panel border border-primary/20 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-4">Contact Messages (30 days)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={charts.contactsByDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="_id" stroke="#999" fontSize={11} />
              <YAxis stroke="#999" allowDecimals={false} />
              <Tooltip contentStyle={{ background: "#1d0f2a", border: "1px solid #dc00f950" }} />
              <Line type="monotone" dataKey="count" stroke="#dc00f9" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-panel border border-primary/20 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-4">Bookings (30 days)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={charts.consultationsByDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="_id" stroke="#999" fontSize={11} />
              <YAxis stroke="#999" allowDecimals={false} />
              <Tooltip contentStyle={{ background: "#1d0f2a", border: "1px solid #dc00f950" }} />
              <Line type="monotone" dataKey="count" stroke="#21d4fd" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-panel border border-primary/20 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-4">Bookings by Status</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={charts.consultationsByStatus}
                dataKey="count"
                nameKey="_id"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {charts.consultationsByStatus.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#1d0f2a", border: "1px solid #dc00f950" }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-panel border border-primary/20 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-4">Bookings by Service</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={charts.consultationsByService}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="_id" stroke="#999" fontSize={10} interval={0} angle={-20} textAnchor="end" height={60} />
              <YAxis stroke="#999" allowDecimals={false} />
              <Tooltip contentStyle={{ background: "#1d0f2a", border: "1px solid #dc00f950" }} />
              <Bar dataKey="count" fill="#b721ff" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
