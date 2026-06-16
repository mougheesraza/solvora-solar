// src/sections/SuccessStories.jsx
import { motion } from "framer-motion";
import { useCountUp } from "../hooks/useCountUp.js";
import { BUSINESS } from "../config/business.js";

const stats = [
  { end: 3400, suffix: "+", label: "Systems installed" },
  { end: 38, prefix: "$", suffix: "M", label: "Saved for customers" },
  { end: 142, suffix: "M", label: "kWh clean energy produced" },
  { end: 61000, label: "Tonnes of CO₂ offset" },
];

const cases = [
  { name: "The Alvarez family", place: "Austin, TX", quote: "Our $290 summer bills dropped to under $30. The system paid for the AC and then some.", roi: "6.2-yr payback", prod: "+13.4 MWh/yr" },
  { name: "Brightline Logistics", place: "Houston, TX", quote: "Demand charges were killing us. Solar plus storage cut our energy spend by 84%.", roi: "$610k 25-yr savings", prod: "84 kW system" },
  { name: "Cedar Hollow Farm", place: "Dallas, TX", quote: "We're fully off-grid now. No bill, no outages, and the irrigation never stops.", roi: "100% offset", prod: "40 kW + battery" },
];

export default function SuccessStories() {
  return (
    <section id="stories" className="section" style={{ background: "var(--emerald-900)", color: "#e6f3ee", position: "relative", overflow: "hidden" }}>
      <span className="sun-arc" style={{ width: 600, height: 600, left: "-12%", top: "-26%", opacity: 0.45 }} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 48px" }}>
          <span className="eyebrow" style={{ color: "var(--gold)", justifyContent: "center" }}>Savings success stories</span>
          <h2 className="h-section" style={{ color: "#fff", marginTop: 14 }}>
            Numbers our customers love to watch grow.
          </h2>
        </div>

        <div className="stat-band">
          {stats.map((s) => (
            <StatBlock key={s.label} {...s} />
          ))}
        </div>

        <div className="case-grid">
          {cases.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={caseCard}
            >
              <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                <span style={{ color: "var(--gold)", letterSpacing: 2 }}>★★★★★</span>
              </div>
              <p style={{ color: "#e9f4ef", fontSize: "1rem", lineHeight: 1.65, marginBottom: 18 }}>
                "{c.quote}"
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid rgba(255,255,255,.12)", paddingTop: 14 }}>
                <div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: "0.95rem" }}>{c.name}</div>
                  <div style={{ color: "#86aa9d", fontSize: "0.82rem" }}>{c.place}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="num" style={{ color: "var(--gold)", fontWeight: 700, fontSize: "0.92rem" }}>{c.roi}</div>
                  <div style={{ color: "#86aa9d", fontSize: "0.8rem" }}>{c.prod}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .stat-band {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;
          padding: 34px; margin-bottom: 44px;
          background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12);
          border-radius: var(--r-xl);
        }
        .case-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        @media (max-width: 880px) {
          .stat-band { grid-template-columns: 1fr 1fr; }
          .case-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 460px) { .stat-band { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

function StatBlock({ end, prefix = "", suffix = "", label }) {
  const [ref, val] = useCountUp(end);
  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div className="num" style={{ fontSize: "clamp(1.8rem, 1rem + 2vw, 2.6rem)", fontWeight: 800, color: "#fff", lineHeight: 1 }}>
        {prefix}{val}{suffix}
      </div>
      <div style={{ color: "#aecdc1", fontSize: "0.9rem", marginTop: 8 }}>{label}</div>
    </div>
  );
}

const caseCard = {
  background: "rgba(255,255,255,.05)",
  border: "1px solid rgba(255,255,255,.12)",
  borderRadius: "var(--r-lg)",
  padding: 24,
};
