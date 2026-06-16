// src/sections/ServiceAreas.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { BUSINESS } from "../config/business.js";
import BookButton from "../components/BookButton.jsx";

export default function ServiceAreas() {
  const [active, setActive] = useState(0);
  const regions = BUSINESS.serviceRegions;

  return (
    <section id="areas" className="section" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <div className="area-grid">
          <div style={{ alignSelf: "center" }}>
            <span className="eyebrow">Service areas</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>
              Bright coverage across the Sun Belt.
            </h2>
            <p className="lead" style={{ marginTop: 16 }}>
              Local crews, local permitting knowledge, and same-week assessments throughout
              our service regions. Don't see your area? We're expanding fast — just ask.
            </p>

            <div style={{ display: "grid", gap: 10, marginTop: 26 }}>
              {regions.map((r, i) => (
                <button
                  key={r}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "14px 18px", borderRadius: "var(--r-md)", textAlign: "left",
                    border: "1px solid",
                    borderColor: active === i ? "var(--emerald-400)" : "var(--line)",
                    background: active === i ? "var(--surface)" : "transparent",
                    boxShadow: active === i ? "var(--shadow-sm)" : "none",
                    color: "var(--ink)", fontFamily: "var(--font-display)", fontWeight: 600,
                    fontSize: "1rem", transition: "all .25s",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: active === i ? "var(--emerald-400)" : "var(--line-strong)" }} />
                    {r}
                  </span>
                  <span style={{ color: "var(--muted-2)", fontSize: "0.85rem" }}>Active ●</span>
                </button>
              ))}
            </div>

            <div style={{ marginTop: 24 }}>
              <BookButton variant="primary" size="lg">Book a site visit</BookButton>
            </div>
          </div>

          {/* Stylized coverage panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="card"
            style={{ padding: 0, overflow: "hidden", minHeight: 440, position: "relative", background: "linear-gradient(160deg, #083d30, #0a5544)" }}
          >
            <span className="sun-arc" style={{ width: 380, height: 380, right: "-10%", top: "-12%", opacity: 0.9 }} />
            <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,.08) 1px, transparent 1px)", backgroundSize: "26px 26px" }} />
            <div style={{ position: "relative", zIndex: 1, padding: 32, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <span style={{ fontFamily: "var(--font-data)", fontSize: "0.74rem", letterSpacing: "0.16em", color: "var(--gold)", textTransform: "uppercase" }}>
                  Now serving
                </span>
                <div className="num" style={{ fontSize: "2.6rem", fontWeight: 800, color: "#fff", marginTop: 8, lineHeight: 1.05 }}>
                  {BUSINESS.serviceRegions[active]}
                </div>
              </div>

              {/* abstract pins */}
              <div style={{ position: "relative", flex: 1, margin: "24px 0" }}>
                {[[20, 30], [62, 22], [44, 58], [78, 64], [30, 74], [88, 40]].map(([x, y], i) => (
                  <span
                    key={i}
                    style={{
                      position: "absolute", left: `${x}%`, top: `${y}%`,
                      width: i === active ? 22 : 12, height: i === active ? 22 : 12,
                      borderRadius: "50%",
                      background: i === active ? "var(--gold)" : "rgba(255,255,255,.5)",
                      boxShadow: i === active ? "0 0 0 8px rgba(244,183,64,.25)" : "none",
                      transition: "all .35s",
                    }}
                  />
                ))}
              </div>

              <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                <MiniStat value={BUSINESS.stats.installs} label="Local installs" />
                <MiniStat value="< 1 wk" label="To first visit" />
                <MiniStat value={BUSINESS.stats.rating} label="Avg. rating" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .area-grid { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: clamp(28px, 4vw, 56px); }
        @media (max-width: 920px) { .area-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

function MiniStat({ value, label }) {
  return (
    <div>
      <div className="num" style={{ color: "#fff", fontSize: "1.3rem", fontWeight: 700 }}>{value}</div>
      <div style={{ color: "#aecdc1", fontSize: "0.8rem" }}>{label}</div>
    </div>
  );
}
