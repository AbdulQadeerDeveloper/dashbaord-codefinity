import React from "react";

export default function StatCard({ label, value, icon }) {
  return (
    <div className="bg-panel border border-primary/20 rounded-xl p-5 flex items-center gap-4">
      <div className="text-3xl">{icon}</div>
      <div>
        <p className="text-gray-400 text-sm">{label}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}
