import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", city: "", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/signup", form);
      login(res.data.token, res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-16" style={{ backgroundColor: "#F8FAF8" }}>
      <h1 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "#1B4332" }}>
        Create Account
      </h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 space-y-4" style={{ border: "1px solid #E6EDE8" }}>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <div>
          <label className="text-sm text-gray-600">Full Name</label>
          <input required value={form.name} onChange={update("name")} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>
        <div>
          <label className="text-sm text-gray-600">Email</label>
          <input type="email" required value={form.email} onChange={update("email")} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>
        <div>
          <label className="text-sm text-gray-600">Password (min 6 characters)</label>
          <input type="password" required minLength={6} value={form.password} onChange={update("password")} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>
        <div>
          <label className="text-sm text-gray-600">City</label>
          <input value={form.city} onChange={update("city")} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>
        <div>
          <label className="text-sm text-gray-600">Phone (optional)</label>
          <input value={form.phone} onChange={update("phone")} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md py-2 font-medium disabled:opacity-50"
          style={{ backgroundColor: "#1B4332", color: "#fff" }}
        >
          {loading ? "Creating account..." : "Sign Up"}
        </button>
        <p className="text-sm text-gray-500 text-center">
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#2D6A4F" }} className="font-medium">Log in</Link>
        </p>
      </form>
    </div>
  );
}
