// src/components/BookingSection.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { BUSINESS } from "../config/business.js";
import { useReveal } from "../hooks/useReveal.js";

/**
 * The twin conversion elements requested in the brief:
 *   Left  — consultation / lead-capture form
 *   Right — the embedded HuboWeb booking calendar
 * Both share identical card styling so they read as a matched pair.
 *
 * Mounts with id="book"; every booking CTA scrolls here.
 */
export default function BookingSection({
  variant = "full", // "full" = with section heading; "bare" = cards only
  id = "book",
}) {
  const ref = useReveal();

  return (
    <section id={id} className="section" style={{ background: "var(--bg-2)" }}>
      <span className="sun-arc" style={{ width: 520, height: 520, left: "-8%", top: "8%", opacity: 0.5 }} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {variant === "full" && (
          <div ref={ref} className="reveal" style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 48px" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Book your assessment</span>
            <h2
              data-booking-heading
              className="h-section"
              style={{ marginTop: 14, outline: "none" }}
            >
              Two ways to start. <span className="text-grad">Both take a minute.</span>
            </h2>
            <p className="lead" style={{ margin: "16px auto 0" }}>
              Request a tailored proposal or grab a live slot on our calendar. A solar
              advisor reviews your roof, usage and incentives — no pressure, no cost.
            </p>
          </div>
        )}

        <div className="booking-grid">
          <ConsultationCard />
          <CalendarCard />
        </div>
      </div>

      <style>{`
        .booking-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(18px, 2.4vw, 30px);
          align-items: stretch;
        }
        @media (max-width: 920px) {
          .booking-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}

/* ---------- Shared twin-card chrome ---------- */
function TwinCard({ tag, title, subtitle, accent, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxShadow: "var(--shadow-md)",
      }}
    >
      <div
        style={{
          padding: "22px 24px",
          background:
            accent === "gold"
              ? "linear-gradient(120deg, #fff7e6, #ffffff)"
              : "linear-gradient(120deg, #eafaf3, #ffffff)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <span className="chip" style={{ marginBottom: 10 }}>
          <Dot accent={accent} /> {tag}
        </span>
        <h3 style={{ fontSize: "1.35rem" }}>{title}</h3>
        <p style={{ color: "var(--muted)", fontSize: "0.95rem", marginTop: 6 }}>{subtitle}</p>
      </div>
      <div style={{ padding: 24, flex: 1, display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </motion.div>
  );
}

function Dot({ accent }) {
  return (
    <span
      style={{
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: accent === "gold" ? "var(--gold)" : "var(--emerald-400)",
        boxShadow: accent === "gold"
          ? "0 0 0 4px rgba(244,183,64,.2)"
          : "0 0 0 4px rgba(43,184,136,.2)",
      }}
    />
  );
}

/* ---------- Left twin: consultation form ---------- */
function ConsultationCard() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    property: "Residential",
    bill: "",
  });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (!form.name || !form.email) return;
    setSent(true);
  };

  return (
    <TwinCard
      tag="Request a proposal"
      title="Get your free solar proposal"
      subtitle="Tell us about your property — we'll map your savings."
      accent="emerald"
    >
      {sent ? (
        <div style={successWrap}>
          <div style={successBadge}>✓</div>
          <h4 style={{ fontSize: "1.15rem" }}>Proposal request received</h4>
          <p style={{ color: "var(--muted)", fontSize: "0.95rem", maxWidth: "34ch" }}>
            A Solvora advisor will reach out within one business day with your custom
            savings estimate and incentive breakdown.
          </p>
          <button className="btn btn-ghost" onClick={() => setSent(false)} style={{ marginTop: 6 }}>
            Send another
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 14 }}>
          <Field label="Full name">
            <input style={input} value={form.name} onChange={update("name")} placeholder="Jordan Rivera" />
          </Field>
          <div style={twoCol}>
            <Field label="Email">
              <input style={input} type="email" value={form.email} onChange={update("email")} placeholder="you@email.com" />
            </Field>
            <Field label="Phone">
              <input style={input} type="tel" value={form.phone} onChange={update("phone")} placeholder="(555) 012-3456" />
            </Field>
          </div>
          <div style={twoCol}>
            <Field label="Property type">
              <select style={input} value={form.property} onChange={update("property")}>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Farm / Agricultural</option>
                <option>Off-grid</option>
              </select>
            </Field>
            <Field label="Avg. monthly bill">
              <select style={input} value={form.bill} onChange={update("bill")}>
                <option value="">Select</option>
                <option>$100 – $200</option>
                <option>$200 – $350</option>
                <option>$350 – $600</option>
                <option>$600+</option>
              </select>
            </Field>
          </div>
          <button className="btn btn-primary btn-block btn-lg" onClick={submit} style={{ marginTop: 4 }}>
            Get my free proposal →
          </button>
          <p style={{ fontSize: "0.78rem", color: "var(--muted-2)", textAlign: "center" }}>
            No spam. No obligation. Your details stay private.
          </p>
        </div>
      )}
    </TwinCard>
  );
}

/* ---------- Right twin: embedded calendar ---------- */
function CalendarCard() {
  return (
    <TwinCard
      tag="Pick a live slot"
      title="Book a solar assessment"
      subtitle="Choose a time that suits you — booked instantly."
      accent="gold"
    >
      <div
        style={{
          flex: 1,
          minHeight: 430,
          borderRadius: "var(--r-md)",
          overflow: "hidden",
          border: "1px solid var(--line)",
          background: "#fff",
        }}
      >
        <iframe
          src={BUSINESS.bookingUrl}
          title="Solvora booking calendar"
          loading="lazy"
          style={{ width: "100%", height: "100%", minHeight: 430, border: "none" }}
        />
      </div>
    </TwinCard>
  );
}

/* ---------- Form atoms ---------- */
function Field({ label, children }) {
  return (
    <label style={{ display: "grid", gap: 6 }}>
      <span style={{ fontFamily: "var(--font-data)", fontSize: "0.78rem", fontWeight: 600, color: "var(--muted)", letterSpacing: "0.02em" }}>
        {label}
      </span>
      {children}
    </label>
  );
}

const input = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: "var(--r-sm)",
  border: "1px solid var(--line-strong)",
  background: "var(--bg)",
  fontFamily: "var(--font-body)",
  fontSize: "0.95rem",
  color: "var(--ink)",
  outline: "none",
};

const twoCol = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 };

const successWrap = {
  margin: "auto",
  display: "grid",
  justifyItems: "center",
  gap: 10,
  textAlign: "center",
  padding: "20px 0",
};
const successBadge = {
  width: 56,
  height: 56,
  borderRadius: "50%",
  display: "grid",
  placeItems: "center",
  background: "linear-gradient(120deg, var(--emerald-400), var(--emerald-600))",
  color: "#fff",
  fontSize: 26,
  boxShadow: "0 12px 30px -10px rgba(14,122,95,.6)",
};
