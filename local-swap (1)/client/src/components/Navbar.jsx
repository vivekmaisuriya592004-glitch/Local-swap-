import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-50" style={{ backgroundColor: "#1B4332" }}>
      <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
        <Link to="/" className="no-underline flex items-center gap-3">
          <span
            className="text-white font-bold"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", letterSpacing: "0.06em" }}
          >
            Local Swap
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="text-sm font-medium no-underline transition-colors"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            Browse
          </Link>

          {user && (
            <Link
              to="/post"
              className="text-sm font-medium no-underline transition-colors"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              Post an Item
            </Link>
          )}

          {user && (
            <Link
              to="/my-listings"
              className="text-sm font-medium no-underline transition-colors"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              My Listings
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm" style={{ color: "#D8F3DC" }}>
                Hi, {user.name.split(" ")[0]}
              </span>
              <button
                onClick={handleLogout}
                className="px-5 py-2 rounded-lg text-sm font-semibold transition-all"
                style={{ backgroundColor: "#D8F3DC", color: "#1B4332" }}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-5 py-2 rounded-lg text-sm font-semibold no-underline transition-all"
              style={{ backgroundColor: "#D8F3DC", color: "#1B4332" }}
            >
              Login
            </Link>
          )}
        </nav>

        <button
          className="md:hidden p-2 flex flex-col gap-1.5"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className="block w-5 h-px" style={{ backgroundColor: "rgba(255,255,255,0.7)" }} />
          <span className="block w-5 h-px" style={{ backgroundColor: "rgba(255,255,255,0.7)" }} />
          <span className="block w-5 h-px" style={{ backgroundColor: "rgba(255,255,255,0.7)" }} />
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          className="md:hidden px-8 pb-5 pt-2 flex flex-col gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium no-underline" style={{ color: "rgba(255,255,255,0.75)" }}>
            Browse
          </Link>
          {user && (
            <Link to="/post" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium no-underline" style={{ color: "rgba(255,255,255,0.75)" }}>
              Post an Item
            </Link>
          )}
          {user && (
            <Link to="/my-listings" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium no-underline" style={{ color: "rgba(255,255,255,0.75)" }}>
              My Listings
            </Link>
          )}
          {user ? (
            <button onClick={handleLogout} className="text-sm font-medium text-left" style={{ color: "rgba(255,255,255,0.75)" }}>
              Logout
            </button>
          ) : (
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium no-underline" style={{ color: "rgba(255,255,255,0.75)" }}>
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
