import React, { useEffect, useState } from "react";
import api from "../api/axios";
import DataTable from "../components/DataTable";

export default function Reviews() {
  const [rows, setRows] = useState([]);
  const load = () => api.get("/reviews/all").then((res) => setRows(res.data));
  useEffect(() => { load(); }, []);

  const toggleApprove = async (id, approved) => {
    await api.patch(`/reviews/${id}`, { approved });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Reviews</h1>
      <DataTable
        rows={rows}
        columns={[
          { key: "name", label: "Name" },
          { key: "email", label: "Email" },
          { key: "rating", label: "Rating", render: (r) => "⭐".repeat(r.rating) },
          { key: "message", label: "Review", render: (r) => <span className="max-w-xs block truncate">{r.message}</span> },
          {
            key: "approved", label: "Status", render: (r) => (
              <button
                onClick={() => toggleApprove(r._id, !r.approved)}
                className={`px-2 py-1 rounded text-xs ${r.approved ? "bg-green-500/20 text-green-300" : "bg-yellow-500/20 text-yellow-300"}`}
              >
                {r.approved ? "Approved" : "Approve"}
              </button>
            )
          },
          { key: "createdAt", label: "Date", render: (r) => new Date(r.createdAt).toLocaleDateString() },
        ]}
      />
    </div>
  );
}
