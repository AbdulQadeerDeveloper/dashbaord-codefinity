import React, { useEffect, useState } from "react";
import api from "../api/axios";
import DataTable from "../components/DataTable";

export default function Bookings() {
  const [rows, setRows] = useState([]);

  const load = () => api.get("/consultations").then((res) => setRows(res.data));
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/consultations/${id}`, { status });
    load();
  };

  const verifyPayment = async (id, paymentStatus) => {
    await api.patch(`/consultations/${id}`, { paymentStatus });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Consultation Bookings</h1>
      <DataTable
        rows={rows}
        columns={[
          { key: "name", label: "Name" },
          { key: "email", label: "Email" },
          { key: "phone", label: "Phone" },
          { key: "service", label: "Service", render: (r) => r.service || "-" },
          { key: "packageName", label: "Package", render: (r) => r.packageName || "-" },
          { key: "advanceAmount", label: "Advance Due", render: (r) => r.advanceAmount ? `Rs. ${r.advanceAmount}` : "-" },
          {
            key: "payment", label: "Payment", render: (r) => (
              <div className="text-xs">
                <div>{r.payment?.transactionId ? `TxID: ${r.payment.transactionId}` : "No tx submitted"}</div>
                {r.payment?.transactionId && r.payment.status !== "verified" && (
                  <div className="flex gap-1 mt-1">
                    <button onClick={() => verifyPayment(r._id, "verified")} className="bg-green-500/20 text-green-300 px-2 py-0.5 rounded">Verify</button>
                    <button onClick={() => verifyPayment(r._id, "rejected")} className="bg-red-500/20 text-red-300 px-2 py-0.5 rounded">Reject</button>
                  </div>
                )}
                {r.payment?.status === "verified" && <span className="text-green-400">Verified ✓</span>}
              </div>
            )
          },
          {
            key: "status", label: "Status", render: (r) => (
              <select
                value={r.status}
                onChange={(e) => updateStatus(r._id, e.target.value)}
                className="bg-black/30 border border-white/10 rounded px-2 py-1 text-xs"
              >
                <option value="pending">pending</option>
                <option value="confirmed">confirmed</option>
                <option value="completed">completed</option>
                <option value="cancelled">cancelled</option>
              </select>
            )
          },
          { key: "createdAt", label: "Date", render: (r) => new Date(r.createdAt).toLocaleString() },
        ]}
      />
    </div>
  );
}
