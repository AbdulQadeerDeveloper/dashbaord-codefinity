import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Dashboard", icon: "📊" },
  { to: "/contacts", label: "Contact Messages", icon: "✉️" },
  { to: "/bookings", label: "Bookings", icon: "📅" },
  { to: "/clients", label: "Clients", icon: "👤" },
  { to: "/reviews", label: "Reviews", icon: "⭐" },
  { to: "/emails", label: "Email Log", icon: "📤" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  return (
    <aside className="w-64 bg-panel min-h-screen flex flex-col justify-between border-r border-primary/20">
      <div>
        <div className="p-6 text-xl font-bold text-white">
          Codeinfinity<span className="text-primary">Admin</span>
        </div>
        <nav className="flex flex-col gap-1 px-3">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                  isActive ? "bg-primary/20 text-primary" : "text-gray-300 hover:bg-white/5"
                }`
              }
            >
              <span>{l.icon}</span> {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="p-4 border-t border-white/10">
        <p className="text-xs text-gray-400 mb-2 truncate">{user?.email}</p>
        <button
          onClick={logout}
          className="w-full text-sm bg-red-500/20 text-red-300 rounded-lg py-2 hover:bg-red-500/30"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
