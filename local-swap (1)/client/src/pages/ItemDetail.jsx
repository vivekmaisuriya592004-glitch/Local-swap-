import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function ItemDetail() {
  const { id } = useParams();
  const { user } = useAuth();

  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    api.get(`/items/${id}`)
      .then((res) => setItem(res.data))
      .catch(() => setError("Item not found"));
  }, [id]);

  async function handleContact(e) {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      await api.post(`/items/${id}/contact`, { message });
      setSent(true);
      setMessage("");
    } catch (err) {
      setError(err.response?.data?.error || "Could not send message");
    } finally {
      setSending(false);
    }
  }

  if (error && !item) {
    return <p className="text-center text-red-600 py-16">{error}</p>;
  }
  if (!item) {
    return <p className="text-center py-16" style={{ color: "#8FA896" }}>Loading...</p>;
  }

  const isOwner = user && user.id === item.userId;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10" style={{ backgroundColor: "#F8FAF8" }}>
      <div className="bg-white rounded-2xl overflow-hidden" style={{ border: "1px solid #E6EDE8" }}>
        <div className="flex items-center justify-center" style={{ aspectRatio: "4/3", backgroundColor: "#ECF2EE" }}>
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
          ) : (
            <span className="text-6xl">📦</span>
          )}
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)", color: "#111" }}>{item.title}</h1>
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={item.type === "trade" ? { backgroundColor: "#D8F3DC", color: "#1B4332" } : { backgroundColor: "#1B4332", color: "#fff" }}
            >
              {item.type === "trade" ? "Swap" : "For Sale"}
            </span>
          </div>

          <p className="mt-1" style={{ color: "#8FA896" }}>{item.city}</p>

          {item.type === "sell" && item.price != null && (
            <p className="text-xl font-bold mt-2" style={{ color: "#1B4332" }}>₹{item.price}</p>
          )}
          {item.type === "trade" && item.tradeFor && (
            <p className="mt-2" style={{ color: "#333" }}><strong>Wants in return:</strong> {item.tradeFor}</p>
          )}

          <p className="mt-4" style={{ color: "#333" }}>{item.description}</p>

          <p className="text-sm mt-4" style={{ color: "#9AA89E" }}>
            Posted by {item.user?.name} · Status: {item.status}
          </p>

          {isOwner ? (
            <p className="text-sm mt-6" style={{ color: "#2D6A4F" }}>This is your listing. Manage it from "My Listings".</p>
          ) : user ? (
            <form onSubmit={handleContact} className="mt-6 pt-4" style={{ borderTop: "1px solid #EEF3EF" }}>
              <label className="text-sm text-gray-600">Message the poster</label>
              {sent && <p className="text-sm mt-1" style={{ color: "#2D6A4F" }}>Message sent! The poster will be notified by email.</p>}
              {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi, I'm interested in this item..."
                className="w-full border rounded-md px-3 py-2 mt-1"
              />
              <button
                type="submit"
                disabled={sending}
                className="mt-2 rounded-md px-4 py-2 text-sm font-medium disabled:opacity-50"
                style={{ backgroundColor: "#1B4332", color: "#fff" }}
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          ) : (
            <p className="text-sm mt-6 pt-4" style={{ color: "#9AA89E", borderTop: "1px solid #EEF3EF" }}>Log in to contact the poster.</p>
          )}
        </div>
      </div>
    </div>
  );
}
