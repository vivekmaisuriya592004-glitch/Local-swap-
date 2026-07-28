import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.token, res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-16" style={{ backgroundColor: "#F8FAF8" }}>
      <h1 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "#1B4332" }}>
        Log In
      </h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 space-y-4" style={{ border: "1px solid #E6EDE8" }}>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <div>
          <label className="text-sm text-gray-600">Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>
        <div>
          <label className="text-sm text-gray-600">Password</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md py-2 font-medium disabled:opacity-50"
          style={{ backgroundColor: "#1B4332", color: "#fff" }}
        >
          {loading ? "Logging in..." : "Log In"}
        </button>
        <p className="text-sm text-gray-500 text-center">
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: "#2D6A4F" }} className="font-medium">Sign up</Link>
        </p>
      </form>
    </div>
  );
}
