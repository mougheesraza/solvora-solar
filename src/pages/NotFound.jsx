// src/pages/NotFound.jsx
import { Link } from "react-router-dom";
import BookButton from "../components/BookButton.jsx";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "120px 24px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <span className="sun-arc" style={{ width: 520, height: 520, left: "50%", top: "10%", transform: "translateX(-50%)", opacity: 0.4 }} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 520 }}>
        <div style={{ fontFamily: "var(--font-data)", fontSize: "5rem", fontWeight: 800, color: "var(--emerald-400)", lineHeight: 1 }}>
          404
        </div>
        <h1 className="h-section" style={{ marginTop: 12 }}>This page went off-grid.</h1>
        <p className="lead" style={{ marginTop: 14 }}>
          The page you're looking for doesn't exist — but your savings still do.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 28 }}>
          <Link to="/" className="btn btn-primary btn-lg">Back to home</Link>
          <BookButton variant="ghost" size="lg">Book a consultation</BookButton>
        </div>
      </div>
    </section>
  );
}
