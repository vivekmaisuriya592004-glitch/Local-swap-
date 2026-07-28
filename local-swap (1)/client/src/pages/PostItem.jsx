import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function PostItem() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    type: "sell",
    price: "",
    tradeFor: "",
    city: user?.city || "",
  });
  const [photo, setPhoto] = useState(null);
  const [coords, setCoords] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center" style={{ backgroundColor: "#F8FAF8" }}>
        <p className="text-gray-600">You need to log in to post an item.</p>
      </div>
    );
  }

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  function detectLocation() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
      () => setError("Could not detect location. You can still post without it.")
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      if (coords) {
        data.append("latitude", coords.latitude);
        data.append("longitude", coords.longitude);
      }
      if (photo) data.append("photo", photo);

      const res = await api.post("/items", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate(`/items/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.error || "Could not create listing");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-10" style={{ backgroundColor: "#F8FAF8" }}>
      <h1 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "#1B4332" }}>
        Post an Item
      </h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 space-y-4" style={{ border: "1px solid #E6EDE8" }}>
        {error && <p className="text-red-600 text-sm">{error}</p>}

        <div>
          <label className="text-sm text-gray-600">Title</label>
          <input required value={form.title} onChange={update("title")} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>

        <div>
          <label className="text-sm text-gray-600">Description</label>
          <textarea required rows={3} value={form.description} onChange={update("description")} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>

        <div>
          <label className="text-sm text-gray-600">Category</label>
          <input required placeholder="e.g. Furniture, Electronics, Books" value={form.category} onChange={update("category")} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>

        <div>
          <label className="text-sm text-gray-600">Listing Type</label>
          <div className="flex gap-3 mt-1">
            <button
              type="button"
              onClick={() => setForm({ ...form, type: "sell" })}
              className="flex-1 py-2 rounded-md border"
              style={form.type === "sell" ? { backgroundColor: "#1B4332", color: "#fff", borderColor: "#1B4332" } : { color: "#555" }}
            >
              Sell
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, type: "trade" })}
              className="flex-1 py-2 rounded-md border"
              style={form.type === "trade" ? { backgroundColor: "#1B4332", color: "#fff", borderColor: "#1B4332" } : { color: "#555" }}
            >
              Swap
            </button>
          </div>
        </div>

        {form.type === "sell" ? (
          <div>
            <label className="text-sm text-gray-600">Price (₹)</label>
            <input type="number" min="0" required value={form.price} onChange={update("price")} className="w-full border rounded-md px-3 py-2 mt-1" />
          </div>
        ) : (
          <div>
            <label className="text-sm text-gray-600">What would you accept in swap?</label>
            <input required value={form.tradeFor} onChange={update("tradeFor")} className="w-full border rounded-md px-3 py-2 mt-1" />
          </div>
        )}

        <div>
          <label className="text-sm text-gray-600">City</label>
          <input required value={form.city} onChange={update("city")} className="w-full border rounded-md px-3 py-2 mt-1" />
        </div>

        <div>
          <button type="button" onClick={detectLocation} className="text-sm font-medium" style={{ color: "#2D6A4F" }}>
            📍 {coords ? "Location detected ✓" : "Use my current location (recommended)"}
          </button>
        </div>

        <div>
          <label className="text-sm text-gray-600">Photo</label>
          <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} className="w-full mt-1" />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md py-2 font-medium disabled:opacity-50"
          style={{ backgroundColor: "#1B4332", color: "#fff" }}
        >
          {loading ? "Posting..." : "Post Listing"}
        </button>
      </form>
    </div>
  );
}
