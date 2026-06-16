// src/components/MobileActionBar.jsx
import { useNavigate, useLocation } from "react-router-dom";
import { BUSINESS } from "../config/business.js";
import { useBooking } from "../context/BookingContext.jsx";

/**
 * Sticky bottom action bar for mobile.
 * Call · Book Consultation · Get Quote · Savings Calculator
 * All booking-related actions connect to the embedded calendar.
 */
export default function MobileActionBar() {
  const { goToBooking } = useBooking();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const toCalculator = () => {
    if (pathname === "/") {
      document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" }), 90);
    }
  };

  return (
    <>
      <nav className="mab" aria-label="Quick actions">
        <a href={BUSINESS.phoneHref} className="mab-item">
          <span className="mab-icon">📞</span>
          Call
        </a>
        <button className="mab-item" onClick={toCalculator}>
          <span className="mab-icon">📊</span>
          Savings
        </button>
        <button className="mab-item" onClick={goToBooking}>
          <span className="mab-icon">💬</span>
          Quote
        </button>
        <button className="mab-item mab-primary" onClick={goToBooking}>
          <span className="mab-icon">☀️</span>
          Book
        </button>
      </nav>

      <style>{`
        .mab {
          position: fixed; left: 0; right: 0; bottom: 0; z-index: 80;
          display: none;
          grid-template-columns: repeat(4, 1fr);
          gap: 6px;
          padding: 8px 8px calc(8px + env(safe-area-inset-bottom));
          background: rgba(255,255,255,.92);
          backdrop-filter: blur(16px);
          border-top: 1px solid var(--line);
          box-shadow: 0 -10px 30px -18px rgba(8,61,48,.4);
        }
        .mab-item {
          display: flex; flex-direction: column; align-items: center; gap: 3px;
          font-family: var(--font-data); font-size: .72rem; font-weight: 600;
          color: var(--emerald-700); background: transparent; border: none;
          padding: 8px 4px; border-radius: 14px;
        }
        .mab-icon { font-size: 1.1rem; }
        .mab-primary {
          background: linear-gradient(120deg, var(--emerald-600), var(--emerald-700));
          color: #fff;
        }
        @media (max-width: 760px) {
          .mab { display: grid; }
          body { padding-bottom: 76px; }
        }
      `}</style>
    </>
  );
}
