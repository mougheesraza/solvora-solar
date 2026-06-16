// src/context/BookingContext.jsx
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { BUSINESS } from "../config/business.js";

const BookingContext = createContext(null);

/**
 * Wraps the app. Exposes goToBooking():
 *   - If an element with id="book" exists on the current page → smooth-scroll to it.
 *   - Otherwise (inner pages without the embedded section) → open the booking modal.
 *
 * Every booking CTA across the site calls goToBooking(), so no button is ever
 * left disconnected and nothing ever opens a new tab or redirects away.
 */
export function BookingProvider({ children }) {
  const [modalOpen, setModalOpen] = useState(false);

  const goToBooking = useCallback(() => {
    const target = document.getElementById("book");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      // nudge focus to the booking heading for accessibility
      const heading = target.querySelector("[data-booking-heading]");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        setTimeout(() => heading.focus({ preventScroll: true }), 600);
      }
    } else {
      setModalOpen(true);
    }
  }, []);

  const closeModal = useCallback(() => setModalOpen(false), []);

  // Lock body scroll + close on Escape while modal is open
  useEffect(() => {
    if (!modalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setModalOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  return (
    <BookingContext.Provider value={{ goToBooking, modalOpen, closeModal }}>
      {children}
      {modalOpen && <BookingModal onClose={closeModal} />}
    </BookingContext.Provider>
  );
}

function BookingModal({ onClose }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book your solar consultation"
      onClick={onClose}
      style={overlay}
    >
      <div onClick={(e) => e.stopPropagation()} style={sheet}>
        <div style={sheetHead}>
          <div>
            <span className="eyebrow" style={{ color: "var(--gold)" }}>
              Book in 60 seconds
            </span>
            <h3 style={{ color: "#fff", fontSize: "1.4rem", marginTop: 6 }}>
              Schedule your free solar consultation
            </h3>
          </div>
          <button onClick={onClose} aria-label="Close" style={closeBtn}>
            ✕
          </button>
        </div>
        <iframe
          src={BUSINESS.bookingUrl}
          title="Solvora booking calendar"
          loading="lazy"
          style={{ width: "100%", height: "62vh", border: "none", background: "#fff" }}
        />
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed",
  inset: 0,
  zIndex: 1000,
  background: "rgba(8, 27, 22, 0.62)",
  backdropFilter: "blur(6px)",
  display: "grid",
  placeItems: "center",
  padding: "clamp(12px, 4vw, 40px)",
  animation: "fadeIn .2s ease",
};

const sheet = {
  width: "min(720px, 100%)",
  maxHeight: "92vh",
  overflow: "hidden",
  borderRadius: "26px",
  background: "var(--surface)",
  boxShadow: "0 50px 120px -30px rgba(0,0,0,.6)",
  display: "flex",
  flexDirection: "column",
};

const sheetHead = {
  background: "linear-gradient(120deg, var(--emerald-700), var(--emerald-900))",
  padding: "22px 26px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
};

const closeBtn = {
  flexShrink: 0,
  width: 40,
  height: 40,
  borderRadius: "50%",
  border: "1px solid rgba(255,255,255,.3)",
  background: "rgba(255,255,255,.12)",
  color: "#fff",
  fontSize: 16,
};

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
