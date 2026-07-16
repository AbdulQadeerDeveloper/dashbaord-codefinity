import React from "react";

export default function DataTable({ columns, rows, emptyText = "No data yet" }) {
  return (
    <div className="bg-panel border border-primary/20 rounded-xl overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-white/5 text-gray-300">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-3 whitespace-nowrap">{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-6 text-center text-gray-500">
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={row._id || i} className="border-t border-white/5 hover:bg-white/5">
                {columns.map((c) => (
                  <td key={c.key} className="px-4 py-3 whitespace-nowrap text-gray-200">
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
