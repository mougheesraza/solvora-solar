// src/sections/Hero.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { BUSINESS } from "../config/business.js";
import { useBooking } from "../context/BookingContext.jsx";
import BookButton from "../components/BookButton.jsx";

const benefits = [
  { icon: "💸", text: "Cut bills up to 92%" },
  { icon: "🏛️", text: "Federal & state incentives" },
  { icon: "🔋", text: "Battery backup ready" },
  { icon: "🛡️", text: "25-year warranty" },
];

export default function Hero() {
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
    <section style={{ position: "relative", overflow: "hidden", paddingBlock: "clamp(48px, 7vw, 96px)" }}>
      {/* ambient sun + sky wash */}
      <div aria-hidden="true" style={skyWash} />
      <span className="sun-arc float-slow" style={{ width: 640, height: 640, right: "-14%", top: "-22%", opacity: 0.85, animationName: "sunPulse" }} />
      <FloatingPanel style={{ top: "16%", left: "4%" }} delay={0} />
      <FloatingPanel style={{ bottom: "12%", left: "44%" }} delay={1.4} small />

      <div className="container hero-grid" style={{ position: "relative", zIndex: 2 }}>
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span className="chip" style={{ marginBottom: 20 }}>
            <span style={{ color: "var(--gold-deep)" }}>★ {BUSINESS.stats.rating}</span>
            <span style={{ color: "var(--muted)" }}>
              from {BUSINESS.stats.reviews} homeowners
            </span>
          </span>

          <h1 className="h-display">
            Turn sunshine into <span className="text-grad">savings</span> with smart solar.
          </h1>

          <p className="lead" style={{ marginTop: 20 }}>
            Reduce your electricity bills, qualify for incentives and tax credits, and
            generate clean energy for decades — engineered, installed and monitored by {BUSINESS.name}.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26 }}>
            {benefits.map((b) => (
              <span key={b.text} className="chip">
                <span aria-hidden="true">{b.icon}</span> {b.text}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
            <button className="btn btn-gold btn-lg" onClick={toCalculator}>
              Calculate savings
            </button>
            <BookButton variant="primary" size="lg">Book solar assessment</BookButton>
            <BookButton variant="ghost" size="lg">Get free proposal</BookButton>
          </div>

          {/* trust strip */}
          <div style={trustStrip}>
            <Stat value={BUSINESS.stats.installs} label="Systems installed" />
            <Divider />
            <Stat value={BUSINESS.stats.co2Saved} label="CO₂ offset" />
            <Divider />
            <Stat value={`${BUSINESS.stats.warrantyYears} yrs`} label="Warranty" />
          </div>
        </motion.div>

        {/* RIGHT — twin booking card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <HeroBookingCard />
        </motion.div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          gap: clamp(30px, 4vw, 64px);
          align-items: center;
        }
        @media (max-width: 980px) {
          .hero-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}

/* The hero's twin conversion card: identical chrome, two modes. */
function HeroBookingCard() {
  const [tab, setTab] = useState("proposal");
  const [calLoaded, setCalLoaded] = useState(false);
  const { goToBooking } = useBooking();

  const pick = (t) => {
    setTab(t);
    if (t === "calendar") setCalLoaded(true);
  };

  return (
    <div className="card" style={heroCard}>
      <div style={{ padding: "20px 22px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="chip">
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--emerald-400)" }} />
            Free · No obligation
          </span>
          <span className="num" style={{ fontSize: "0.8rem", color: "var(--muted-2)" }}>2 min</span>
        </div>

        {/* segmented toggle */}
        <div style={seg}>
          <button onClick={() => pick("proposal")} style={segBtn(tab === "proposal")}>
            Request proposal
          </button>
          <button onClick={() => pick("calendar")} style={segBtn(tab === "calendar")}>
            Book a slot
          </button>
        </div>
      </div>

      <div style={{ padding: "18px 22px 24px", minHeight: 392 }}>
        {tab === "proposal" ? (
          <HeroForm onSwitch={() => pick("calendar")} />
        ) : (
          <div style={{ borderRadius: "var(--r-md)", overflow: "hidden", border: "1px solid var(--line)", height: 392 }}>
            {calLoaded ? (
              <iframe
                src={BUSINESS.bookingUrl}
                title="Solvora booking calendar"
                loading="lazy"
                style={{ width: "100%", height: "100%", border: "none" }}
              />
            ) : (
              <div style={{ display: "grid", placeItems: "center", height: "100%" }}>
                <button className="btn btn-primary" onClick={goToBooking}>Loading calendar…</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function HeroForm({ onSwitch }) {
  const [sent, setSent] = useState(false);
  const [v, setV] = useState({ name: "", email: "", bill: "" });
  const up = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  if (sent) {
    return (
      <div style={{ display: "grid", placeItems: "center", textAlign: "center", gap: 12, height: 352 }}>
        <div style={badge}>✓</div>
        <h4 style={{ fontSize: "1.15rem" }}>You're on the list ☀️</h4>
        <p style={{ color: "var(--muted)", fontSize: "0.94rem", maxWidth: "32ch" }}>
          We'll email your custom savings estimate within one business day.
        </p>
        <button className="btn btn-ghost" onClick={onSwitch}>Or pick a live slot →</button>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 13 }}>
      <h4 style={{ fontSize: "1.18rem" }}>See your savings in 2 minutes</h4>
      <input style={hInput} placeholder="Full name" value={v.name} onChange={up("name")} />
      <input style={hInput} type="email" placeholder="Email address" value={v.email} onChange={up("email")} />
      <select style={hInput} value={v.bill} onChange={up("bill")}>
        <option value="">Average monthly electric bill</option>
        <option>$100 – $200</option>
        <option>$200 – $350</option>
        <option>$350 – $600</option>
        <option>$600+</option>
      </select>
      <button
        className="btn btn-primary btn-block btn-lg"
        onClick={() => v.name && v.email && setSent(true)}
      >
        Get my free proposal →
      </button>
      <p style={{ fontSize: "0.78rem", color: "var(--muted-2)", textAlign: "center" }}>
        Prefer to talk? <button onClick={onSwitch} style={linkBtn}>Book a live slot</button>
      </p>
    </div>
  );
}

/* ---------- atoms ---------- */
function Stat({ value, label }) {
  return (
    <div>
      <div className="num" style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--ink)" }}>{value}</div>
      <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{label}</div>
    </div>
  );
}
function Divider() {
  return <span style={{ width: 1, alignSelf: "stretch", background: "var(--line-strong)" }} />;
}
function FloatingPanel({ style, delay = 0, small }) {
  const s = small ? 64 : 92;
  return (
    <div
      aria-hidden="true"
      className="float-med"
      style={{
        position: "absolute",
        width: s,
        height: s * 0.72,
        borderRadius: 12,
        background: "linear-gradient(135deg, #0e7a5f, #083d30)",
        border: "2px solid rgba(255,255,255,.4)",
        boxShadow: "var(--shadow-md)",
        backgroundImage:
          "linear-gradient(135deg, #0e7a5f, #083d30), repeating-linear-gradient(90deg, transparent 0 18px, rgba(255,255,255,.12) 18px 19px)",
        animationDelay: `${delay}s`,
        opacity: 0.85,
        zIndex: 1,
        ...style,
      }}
    />
  );
}

/* ---------- styles ---------- */
const skyWash = {
  position: "absolute",
  inset: 0,
  background:
    "radial-gradient(1200px 520px at 78% -10%, rgba(84,169,232,.18), transparent 60%), radial-gradient(800px 460px at 12% 110%, rgba(43,184,136,.12), transparent 60%)",
  zIndex: 0,
};
const trustStrip = {
  display: "flex",
  alignItems: "center",
  gap: 22,
  marginTop: 38,
  paddingTop: 26,
  borderTop: "1px solid var(--line)",
};
const heroCard = {
  boxShadow: "var(--shadow-lg)",
  border: "1px solid var(--line)",
  overflow: "hidden",
  background: "linear-gradient(180deg, #ffffff, #fbfdfc)",
};
const seg = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 4,
  background: "var(--bg-2)",
  borderRadius: "var(--r-pill)",
  padding: 4,
  marginTop: 16,
};
const segBtn = (active) => ({
  border: "none",
  borderRadius: "var(--r-pill)",
  padding: "10px 12px",
  fontFamily: "var(--font-display)",
  fontWeight: 600,
  fontSize: "0.9rem",
  color: active ? "#fff" : "var(--muted)",
  background: active ? "linear-gradient(120deg, var(--emerald-600), var(--emerald-700))" : "transparent",
  boxShadow: active ? "var(--shadow-sm)" : "none",
  transition: "all .25s",
});
const hInput = {
  width: "100%",
  padding: "13px 15px",
  borderRadius: "var(--r-sm)",
  border: "1px solid var(--line-strong)",
  background: "var(--bg)",
  fontFamily: "var(--font-body)",
  fontSize: "0.96rem",
  color: "var(--ink)",
  outline: "none",
};
const linkBtn = {
  border: "none",
  background: "none",
  color: "var(--emerald-600)",
  fontWeight: 600,
  cursor: "pointer",
  fontFamily: "var(--font-body)",
  fontSize: "0.78rem",
};
const badge = {
  width: 54,
  height: 54,
  borderRadius: "50%",
  display: "grid",
  placeItems: "center",
  background: "linear-gradient(120deg, var(--emerald-400), var(--emerald-600))",
  color: "#fff",
  fontSize: 24,
};
