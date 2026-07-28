export default function Footer() {
  return (
    <footer className="py-10" style={{ backgroundColor: "#0D2B1E" }}>
      <div className="max-w-6xl mx-auto px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <span
          className="font-bold"
          style={{ fontFamily: "var(--font-display)", color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", letterSpacing: "0.06em" }}
        >
          Local Swap
        </span>
        <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.35)" }}>
          © {new Date().getFullYear()} Local Swap
        </p>
        <div className="flex items-center gap-6 text-xs">
          {["About", "Safety", "Terms", "Privacy"].map((l) => (
            <a
              key={l}
              href="#"
              className="no-underline transition-colors"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
