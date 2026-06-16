// src/sections/Incentives.jsx
import { motion } from "framer-motion";
import BookButton from "../components/BookButton.jsx";

const items = [
  {
    badge: "Federal",
    value: "30%",
    title: "Federal Solar Tax Credit",
    body: "Claim 30% of your total system cost back as a credit on your federal taxes through the Residential Clean Energy Credit.",
  },
  {
    badge: "State",
    value: "$0",
    title: "Property tax exemption",
    body: "In most states, the added home value from solar is exempt from property tax — your assessment doesn't rise.",
  },
  {
    badge: "Utility",
    value: "Rebates",
    title: "Local rebates & net metering",
    body: "Earn bill credits for excess power you export, plus one-time utility rebates available in many service areas.",
  },
  {
    badge: "Finance",
    value: "$0 down",
    title: "Flexible financing",
    body: "Solar loans, leases and PPAs that often cost less per month than your current electric bill. Own your system outright.",
  },
];

export default function Incentives() {
  return (
    <section id="incentives" className="section" style={{ background: "var(--emerald-900)", color: "#e6f3ee", overflow: "hidden", position: "relative" }}>
      <span className="sun-arc" style={{ width: 560, height: 560, right: "-10%", bottom: "-30%", opacity: 0.5 }} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
          <div style={{ maxWidth: 620 }}>
            <span className="eyebrow" style={{ color: "var(--gold)" }}>Incentives & tax credits</span>
            <h2 className="h-section" style={{ color: "#fff", marginTop: 14 }}>
              The government wants you to go solar. <span style={{ color: "var(--gold)" }}>Let's collect.</span>
            </h2>
            <p style={{ color: "#aecdc1", marginTop: 16, fontSize: "1.1rem", maxWidth: "56ch" }}>
              Between federal credits, state exemptions and utility programs, incentives can
              cover a third of your system or more. We handle the paperwork.
            </p>
          </div>
          <BookButton variant="gold" size="lg">Check my incentives</BookButton>
        </div>

        <div className="inc-grid">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              style={incCard}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
                <span style={incBadge}>{it.badge}</span>
                <span className="num" style={{ fontSize: "2rem", fontWeight: 800, color: "var(--gold)", lineHeight: 1 }}>{it.value}</span>
              </div>
              <h3 style={{ color: "#fff", fontSize: "1.18rem", marginBottom: 10 }}>{it.title}</h3>
              <p style={{ color: "#a9c8bc", fontSize: "0.95rem", lineHeight: 1.65 }}>{it.body}</p>
            </motion.div>
          ))}
        </div>

        <p style={{ color: "#86aa9d", fontSize: "0.82rem", marginTop: 24, textAlign: "center" }}>
          Incentive availability varies by location and tax situation. We'll confirm exactly what you qualify for.
        </p>
      </div>

      <style>{`
        .inc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
        @media (max-width: 900px) { .inc-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 540px) { .inc-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

const incCard = {
  background: "rgba(255,255,255,.05)",
  border: "1px solid rgba(255,255,255,.12)",
  borderRadius: "var(--r-lg)",
  padding: 26,
  backdropFilter: "blur(4px)",
};
const incBadge = {
  fontFamily: "var(--font-data)",
  fontSize: "0.72rem",
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#d9ece4",
  border: "1px solid rgba(255,255,255,.2)",
  borderRadius: "var(--r-pill)",
  padding: "5px 11px",
};
