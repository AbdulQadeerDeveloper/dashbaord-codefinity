import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark px-4">
      <form onSubmit={submit} className="bg-panel border border-primary/20 rounded-2xl p-8 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-white mb-1">Admin Login</h1>
        <p className="text-gray-400 text-sm mb-6">Codeinfinitytech dashboard</p>

        {error && <div className="bg-red-500/20 text-red-300 text-sm rounded-lg px-3 py-2 mb-4">{error}</div>}

        <label className="text-sm text-gray-300">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mt-1 mb-4 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-primary"
        />

        <label className="text-sm text-gray-300">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mt-1 mb-6 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-primary"
        />

        <button
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#b721ff] to-[#21d4fd] rounded-lg py-2.5 font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
