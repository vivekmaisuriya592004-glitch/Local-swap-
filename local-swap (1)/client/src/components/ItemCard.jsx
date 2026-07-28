import { useState } from "react";
import { Link } from "react-router-dom";
import { timeAgo } from "../utils/timeAgo.js";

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

export default function ItemCard({ item }) {
  const [hovered, setHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <Link
      to={`/items/${item.id}`}
      className="no-underline"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <article
        className="bg-white rounded-2xl overflow-hidden flex flex-col cursor-pointer"
        style={{
          border: "1px solid #E6EDE8",
          boxShadow: hovered ? "0 16px 48px rgba(27,67,50,0.11)" : "0 1px 3px rgba(0,0,0,0.05)",
          transform: hovered ? "translateY(-3px)" : "translateY(0)",
          transition: "box-shadow 0.22s ease, transform 0.22s ease",
        }}
      >
        <div className="relative overflow-hidden" style={{ aspectRatio: "4/3", backgroundColor: "#ECF2EE" }}>
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.title}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              className="w-full h-full object-cover"
              style={{
                opacity: imgLoaded ? 1 : 0,
                transform: hovered ? "scale(1.04)" : "scale(1)",
                transition: "opacity 0.35s ease, transform 0.5s ease",
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">📦</div>
          )}

          <div className="absolute top-3 right-3">
            {item.type === "trade" ? (
              <span
                className="px-2.5 py-1 rounded-md text-xs font-semibold tracking-wide"
                style={{ backgroundColor: "#D8F3DC", color: "#1B4332", fontFamily: "var(--font-display)", letterSpacing: "0.07em" }}
              >
                Swap
              </span>
            ) : (
              <span
                className="px-2.5 py-1 rounded-md text-xs font-bold tracking-wide"
                style={{ backgroundColor: "#1B4332", color: "#fff", fontFamily: "var(--font-display)", letterSpacing: "0.04em" }}
              >
                {item.price != null ? `₹${item.price}` : "Price on ask"}
              </span>
            )}
          </div>
        </div>

        <div className="p-4 flex flex-col gap-2.5 flex-1">
          <h3
            className="font-semibold leading-snug"
            style={{ fontSize: "0.93rem", color: "#111" }}
          >
            {item.title}
          </h3>

          <span
            className="text-xs w-fit px-2 py-0.5 rounded"
            style={{ backgroundColor: "#F2F7F3", color: "#3A6B50" }}
          >
            {item.category}
          </span>

          <div
            className="mt-auto pt-3 flex items-center justify-between text-xs"
            style={{ borderTop: "1px solid #EEF3EF", color: "#9AA89E" }}
          >
            <span className="flex items-center gap-1.5">
              <IconPin color="#B2D4BB" />
              {item.city}
              {item.distanceKm != null && ` · ${item.distanceKm.toFixed(1)} km`}
            </span>
            <span>{timeAgo(item.createdAt)}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
