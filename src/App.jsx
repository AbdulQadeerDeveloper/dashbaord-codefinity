import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Contacts from "./pages/Contacts";
import Bookings from "./pages/Bookings";
import Clients from "./pages/Clients";
import Reviews from "./pages/Reviews";
import Emails from "./pages/Emails";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-dark flex items-center justify-center text-gray-400">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/*"
        element={
          <Protected>
            <div className="flex">
              <Sidebar />
              <main className="flex-1 p-8 bg-dark min-h-screen">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/contacts" element={<Contacts />} />
                  <Route path="/bookings" element={<Bookings />} />
                  <Route path="/clients" element={<Clients />} />
                  <Route path="/reviews" element={<Reviews />} />
                  <Route path="/emails" element={<Emails />} />
                </Routes>
              </main>
            </div>
          </Protected>
        }
      />
    </Routes>
  );
}
