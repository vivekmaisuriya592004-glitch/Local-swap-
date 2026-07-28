import { useEffect, useState } from "react";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import ItemCard from "../components/ItemCard.jsx";

export default function MyListings() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await api.get("/items/mine");
    setItems(res.data);
    setLoading(false);
  }

  useEffect(() => {
    if (user) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  async function markSwapped(itemId) {
    await api.patch(`/items/${itemId}/status`, { status: "swapped" });
    load();
  }

  if (!user) {
    return <p className="text-center py-16" style={{ color: "#8FA896" }}>Log in to see your listings.</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-8 py-10" style={{ backgroundColor: "#F8FAF8" }}>
      <h1 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "#1B4332" }}>
        My Listings
      </h1>
      {loading ? (
        <p style={{ color: "#8FA896" }}>Loading...</p>
      ) : items.length === 0 ? (
        <p style={{ color: "#8FA896" }}>You haven't posted anything yet.</p>
      ) : (
        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(265px, 1fr))" }}>
          {items.map((item) => (
            <div key={item.id} className="space-y-2">
              <ItemCard item={item} />
              {item.status === "active" ? (
                <button
                  onClick={() => markSwapped(item.id)}
                  className="w-full text-xs rounded-md py-1.5 font-medium"
                  style={{ backgroundColor: "#2D6A4F", color: "#fff" }}
                >
                  Mark as Swapped
                </button>
              ) : (
                <p className="text-xs text-center" style={{ color: "#9AA89E" }}>Swapped ✓</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
