import React, { useEffect, useState } from "react";
import api from "../api/axios";
import DataTable from "../components/DataTable";

export default function Emails() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get("/admin/emails").then((res) => setRows(res.data)); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Email Log</h1>
      <DataTable
        rows={rows}
        columns={[
          { key: "to", label: "To" },
          { key: "subject", label: "Subject" },
          { key: "type", label: "Type" },
          {
            key: "status", label: "Status", render: (r) => (
              <span className={r.status === "sent" ? "text-green-400" : "text-red-400"}>{r.status}</span>
            )
          },
          { key: "createdAt", label: "Sent", render: (r) => new Date(r.createdAt).toLocaleString() },
        ]}
      />
    </div>
  );
}
