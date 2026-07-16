import React, { useEffect, useState } from "react";
import api from "../api/axios";
import DataTable from "../components/DataTable";

export default function Contacts() {
  const [rows, setRows] = useState([]);

  const load = () => api.get("/contact").then((res) => setRows(res.data));
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/contact/${id}`, { status });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Contact Messages</h1>
      <DataTable
        rows={rows}
        columns={[
          { key: "name", label: "Name" },
          { key: "email", label: "Email" },
          { key: "phone", label: "Phone", render: (r) => r.phone || "-" },
          { key: "subject", label: "Subject", render: (r) => r.subject || "-" },
          { key: "message", label: "Message", render: (r) => <span className="max-w-xs block truncate">{r.message}</span> },
          {
            key: "status", label: "Status", render: (r) => (
              <select
                value={r.status}
                onChange={(e) => updateStatus(r._id, e.target.value)}
                className="bg-black/30 border border-white/10 rounded px-2 py-1 text-xs"
              >
                <option value="new">new</option>
                <option value="read">read</option>
                <option value="replied">replied</option>
              </select>
            )
          },
          { key: "createdAt", label: "Date", render: (r) => new Date(r.createdAt).toLocaleString() },
        ]}
      />
    </div>
  );
}
