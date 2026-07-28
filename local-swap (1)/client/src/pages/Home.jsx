import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";
import ItemCard from "../components/ItemCard.jsx";

const CATEGORIES = ["All", "Electronics", "Furniture", "Clothing", "Sports", "Books", "Music", "Garden", "Home"];

function IconPin({ color = "currentColor" }) {
  return (
    <svg width="11" height="13" viewBox="0 0 11 13" fill="none">
      <path
        d="M5.5 0C3.29 0 1.5 1.79 1.5 4C1.5 7.25 5.5 13 5.5 13C5.5 13 9.5 7.25 9.5 4C9.5 1.79 7.71 0 5.5 0ZM5.5 5.5C4.67 5.5 4 4.83 4 4C4 3.17 4.67 2.5 5.5 2.5C6.33 2.5 7 3.17 7 4C7 4.83 6.33 5.5 5.5 5.5Z"
        fill={color}
      />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 12L15.5 15.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [city, setCity] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [useNearMe, setUseNearMe] = useState(false);

  async function fetchItems(coords) {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (activeCategory !== "All") params.category = activeCategory;

      if (coords) {
        params.lat = coords.latitude;
        params.lng = coords.longitude;
        params.radiusKm = 25;
      } else if (city) {
        params.city = city;
      }

      const res = await api.get("/items", { params });
      setItems(res.data);
    } catch (err) {
      setError("Could not load listings. Is the backend server running?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  function handleSearch() {
    setUseNearMe(false);
    fetchItems();
  }

  function handleNearMe() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUseNearMe(true);
        fetchItems({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      },
      () => setError("Could not get your location. Please allow location access.")
    );
  }

  return (
    <div style={{ fontFamily: "var(--font-body)", backgroundColor: "#F8FAF8", minHeight: "100vh" }}>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(160deg, #1B4332 0%, #2D6A4F 55%, #52B788 100%)",
          padding: "6rem 2rem 7rem",
        }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <p
            className="text-xs font-semibold mb-5 uppercase"
            style={{ color: "#95D5B2", fontFamily: "var(--font-display)", letterSpacing: "0.22em" }}
          >
            Neighborhood Marketplace
          </p>

          <h1
            className="text-white mb-5"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.8rem, 6vw, 5rem)",
              fontWeight: 700,
              lineHeight: 1.0,
            }}
          >
            Buy, sell, or swap
            <br />
            <span style={{ color: "#D8F3DC", fontStyle: "italic", fontWeight: 400 }}>nearby.</span>
          </h1>

          <p className="mb-10 mx-auto max-w-md" style={{ fontSize: "1rem", lineHeight: 1.7, color: "rgba(255,255,255,0.62)" }}>
            Find used items near you, message the poster, and arrange a
            local pickup — or offer a swap instead of cash.
          </p>

          <div
            className="flex flex-col sm:flex-row rounded-xl overflow-hidden mx-auto"
            style={{ backgroundColor: "#fff", boxShadow: "0 24px 64px rgba(0,0,0,0.22)", maxWidth: "700px" }}
          >
            <div className="flex items-center gap-3 px-5 py-4 sm:w-56 shrink-0" style={{ borderBottom: "1px solid #EEF2EE" }}>
              <IconPin color="#95D5B2" />
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-semibold" style={{ color: "#1B4332", fontSize: "0.6rem", letterSpacing: "0.16em" }}>CITY</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Vadodara"
                  className="text-sm font-medium bg-transparent outline-none w-full"
                  style={{ color: "#1a1a18", marginTop: "1px" }}
                />
              </div>
            </div>

            <button
              onClick={handleSearch}
              className="flex items-center justify-center gap-2.5 px-7 py-4 font-semibold text-sm transition-colors flex-1"
              style={{ backgroundColor: "#1B4332", color: "#fff", letterSpacing: "0.04em" }}
            >
              <IconSearch />
              Search
            </button>
          </div>

          <div className="mt-4">
            <button
              onClick={handleNearMe}
              className="text-sm font-medium px-4 py-2 rounded-lg"
              style={{ backgroundColor: "rgba(255,255,255,0.12)", color: "#D8F3DC" }}
            >
              📍 Use my current location instead
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-8 flex-wrap">
            {["Free to list", "Sell or swap", "Message before you meet"].map((text) => (
              <span key={text} className="flex items-center gap-2 text-xs" style={{ color: "rgba(255,255,255,0.48)" }}>
                <span className="w-1 h-1 rounded-full inline-block" style={{ backgroundColor: "#95D5B2" }} />
                {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Filter strip */}
      <div className="sticky z-40 bg-white border-b overflow-x-auto" style={{ top: "64px", borderColor: "#E6EDE8" }}>
        <div className="max-w-6xl mx-auto px-8 flex items-center gap-2 py-3">
          <span className="text-xs font-semibold shrink-0 mr-1" style={{ color: "#9AA89E", letterSpacing: "0.13em", fontFamily: "var(--font-display)" }}>
            FILTER
          </span>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0"
                style={{
                  backgroundColor: isActive ? "#1B4332" : "transparent",
                  color: isActive ? "#fff" : "#555",
                  border: isActive ? "1px solid #1B4332" : "1px solid #E0E8E2",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Listings */}
      <main className="max-w-6xl mx-auto px-8 py-12">
        <div className="flex items-baseline justify-between mb-8">
          <div>
            <h2 className="font-bold" style={{ fontFamily: "var(--font-display)", fontSize: "1.65rem", color: "#111" }}>
              {activeCategory === "All" ? "Latest Listings" : activeCategory}
            </h2>
            <p className="text-sm mt-1" style={{ color: "#8FA896" }}>
              {loading ? "Loading..." : `${items.length} item${items.length !== 1 ? "s" : ""}`}
              {useNearMe && " near you"}
              {!useNearMe && city && ` in ${city}`}
            </p>
          </div>
        </div>

        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

        {loading ? (
          <p style={{ color: "#8FA896" }}>Loading listings...</p>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center py-28 text-center">
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "#9AA89E" }}>
              No listings in this category yet.
            </p>
            <p className="text-sm mt-2" style={{ color: "#b5c0b8" }}>Be the first to post something.</p>
          </div>
        ) : (
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(265px, 1fr))" }}>
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>

      {/* How it works */}
      <section className="py-16" style={{ backgroundColor: "#D8F3DC" }}>
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-center font-bold mb-10" style={{ fontFamily: "var(--font-display)", fontSize: "1.75rem", color: "#1B4332" }}>
            How it works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { step: "01", title: "Post your item", desc: "Add a photo, title, and your asking price or swap offer. It takes under two minutes." },
              { step: "02", title: "Message and arrange", desc: "Interested buyers message you directly through the site. Agree on a price or swap." },
              { step: "03", title: "Meet and exchange", desc: "Arrange a convenient local pickup and complete the exchange in person." },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-7 flex flex-col gap-4" style={{ border: "1px solid rgba(27,67,50,0.08)" }}>
                <span className="text-xs font-bold" style={{ fontFamily: "var(--font-display)", color: "#95D5B2", letterSpacing: "0.18em" }}>
                  {item.step}
                </span>
                <h3 className="font-semibold" style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", color: "#1B4332" }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#5A7060" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center" style={{ background: "linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)" }}>
        <div className="max-w-xl mx-auto px-8">
          <h2 className="text-white font-bold mb-4" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 2.8rem)" }}>
            Got something to sell or swap?
          </h2>
          <p className="mb-9" style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
            Post your first listing in under two minutes — it's free.
          </p>
          <Link
            to="/post"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-semibold text-sm no-underline transition-all"
            style={{ backgroundColor: "#D8F3DC", color: "#1B4332", boxShadow: "0 4px 24px rgba(0,0,0,0.18)" }}
          >
            Post an Item — Free
          </Link>
        </div>
      </section>
    </div>
  );
}
