import React, { useEffect, useState } from "react";
import api from "../api/axios";
import DataTable from "../components/DataTable";

export default function Clients() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get("/admin/clients").then((res) => setRows(res.data)); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Clients</h1>
      <DataTable
        rows={rows}
        columns={[
          { key: "name", label: "Name" },
          { key: "email", label: "Email" },
          { key: "phone", label: "Phone", render: (r) => r.phone || "-" },
          { key: "createdAt", label: "Joined", render: (r) => new Date(r.createdAt).toLocaleDateString() },
        ]}
      />
    </div>
  );
}
