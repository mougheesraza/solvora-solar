// src/sections/Calculator.jsx
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import BookButton from "../components/BookButton.jsx";

const OFFSET = { Residential: 0.88, Commercial: 0.82 };
const UTILITY_INFLATION = 0.034; // ~3.4%/yr
const YEARS = 25;

export default function Calculator() {
  const [bill, setBill] = useState(280);
  const [type, setType] = useState("Residential");

  const r = useMemo(() => {
    const offset = OFFSET[type];
    const monthly = Math.round(bill * offset);
    const annual = monthly * 12;
    // 25-yr savings with utility inflation (geometric series)
    const g = 1 + UTILITY_INFLATION;
    const lifetime = Math.round(annual * (Math.pow(g, YEARS) - 1) / (g - 1));
    const systemCost = Math.round(bill * 12 * (type === "Commercial" ? 6.2 : 7.1)); // rough net cost after incentives
    const payback = Math.max(4, +(systemCost / annual).toFixed(1));
    return { offset, monthly, annual, lifetime, payback, pct: Math.round(offset * 100) };
  }, [bill, type]);

  return (
    <section id="calculator" className="section">
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 52px" }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>Solar savings calculator</span>
          <h2 className="h-section" style={{ marginTop: 14 }}>
            See what the sun could save you.
          </h2>
          <p className="lead" style={{ margin: "16px auto 0" }}>
            Drag your average bill below. We'll model your offset, annual savings and
            25-year return — then refine it precisely during your free assessment.
          </p>
        </div>

        <div className="calc-grid">
          {/* Controls + gauge */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="card"
            style={{ padding: "clamp(24px, 3vw, 38px)" }}
          >
            <div style={{ display: "flex", gap: 8, marginBottom: 26 }}>
              {["Residential", "Commercial"].map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  style={{
                    flex: 1,
                    padding: "12px",
                    borderRadius: "var(--r-pill)",
                    border: "1px solid",
                    borderColor: type === t ? "transparent" : "var(--line-strong)",
                    background: type === t ? "linear-gradient(120deg, var(--emerald-600), var(--emerald-700))" : "var(--surface)",
                    color: type === t ? "#fff" : "var(--muted)",
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                  }}
                >
                  {t}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <span style={{ fontFamily: "var(--font-data)", fontSize: "0.82rem", fontWeight: 600, color: "var(--muted)", letterSpacing: "0.04em" }}>
                AVERAGE MONTHLY BILL
              </span>
              <span className="num" style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--emerald-700)" }}>
                ${bill}
              </span>
            </div>
            <input
              type="range"
              min={80}
              max={900}
              step={10}
              value={bill}
              onChange={(e) => setBill(+e.target.value)}
              className="calc-range"
              aria-label="Average monthly electricity bill"
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-data)", fontSize: "0.75rem", color: "var(--muted-2)", marginTop: 6 }}>
              <span>$80</span><span>$900</span>
            </div>

            <Gauge pct={r.pct} />
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            style={{ display: "grid", gap: 16, alignContent: "start" }}
          >
            <ResultCard
              big={`$${r.monthly.toLocaleString()}`}
              unit="/mo"
              label="Estimated monthly savings"
              accent="emerald"
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <ResultCard big={`$${r.annual.toLocaleString()}`} unit="/yr" label="Annual savings" small />
              <ResultCard big={`${r.payback} yrs`} label="Est. payback period" small accent="sky" />
            </div>
            <ResultCard
              big={`$${r.lifetime.toLocaleString()}`}
              label={`Projected ${YEARS}-year savings`}
              accent="gold"
              hint="Includes ~3.4%/yr utility price inflation"
            />
            <div className="card" style={{ padding: 20, display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between", background: "var(--bg-2)" }}>
              <span style={{ color: "var(--muted)", fontSize: "0.95rem", maxWidth: "28ch" }}>
                Want exact numbers for your roof and utility rate?
              </span>
              <BookButton variant="primary">Calculate my real savings →</BookButton>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .calc-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(20px, 2.6vw, 34px);
          align-items: stretch;
        }
        @media (max-width: 920px) { .calc-grid { grid-template-columns: 1fr; } }

        .calc-range {
          -webkit-appearance: none; appearance: none;
          width: 100%; height: 8px; border-radius: 8px; margin-top: 4px;
          background: linear-gradient(90deg, var(--emerald-400), var(--gold));
          outline: none;
        }
        .calc-range::-webkit-slider-thumb {
          -webkit-appearance: none; appearance: none;
          width: 26px; height: 26px; border-radius: 50%;
          background: #fff; border: 4px solid var(--emerald-600);
          box-shadow: var(--shadow-md); cursor: pointer;
        }
        .calc-range::-moz-range-thumb {
          width: 26px; height: 26px; border-radius: 50%;
          background: #fff; border: 4px solid var(--emerald-600);
          box-shadow: var(--shadow-md); cursor: pointer;
        }
      `}</style>
    </section>
  );
}

/* Animated sun-arc gauge — the brand signature */
function Gauge({ pct }) {
  const R = 92;
  const C = Math.PI * R; // half-circle circumference
  const dash = (pct / 100) * C;

  return (
    <div style={{ display: "grid", placeItems: "center", marginTop: 30 }}>
      <svg width="240" height="148" viewBox="0 0 240 148" role="img" aria-label={`${pct}% energy offset`}>
        <defs>
          <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--emerald-400)" />
            <stop offset="0.6" stopColor="var(--sky)" />
            <stop offset="1" stopColor="var(--gold)" />
          </linearGradient>
        </defs>
        {/* track */}
        <path d="M 28 128 A 92 92 0 0 1 212 128" fill="none" stroke="var(--line)" strokeWidth="16" strokeLinecap="round" />
        {/* value */}
        <motion.path
          d="M 28 128 A 92 92 0 0 1 212 128"
          fill="none"
          stroke="url(#arcGrad)"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          whileInView={{ strokeDashoffset: C - dash }}
          viewport={{ once: false }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        {/* sun */}
        <circle cx="120" cy="128" r="9" fill="var(--gold)" />
        <text x="120" y="104" textAnchor="middle" fontFamily="var(--font-data)" fontSize="34" fontWeight="700" fill="var(--ink)">{pct}%</text>
        <text x="120" y="124" textAnchor="middle" fontFamily="var(--font-data)" fontSize="11" fill="var(--muted)">BILL OFFSET</text>
      </svg>
    </div>
  );
}

function ResultCard({ big, unit, label, hint, accent = "emerald", small }) {
  const colors = {
    emerald: "var(--emerald-600)",
    gold: "var(--gold-deep)",
    sky: "var(--sky)",
  };
  return (
    <div className="card" style={{ padding: small ? 18 : 24, position: "relative", overflow: "hidden" }}>
      <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: colors[accent] }} />
      <div className="num" style={{ fontSize: small ? "1.7rem" : "2.4rem", fontWeight: 700, color: "var(--ink)", lineHeight: 1 }}>
        {big}
        {unit && <span style={{ fontSize: "0.9rem", color: "var(--muted)", fontWeight: 600 }}> {unit}</span>}
      </div>
      <div style={{ color: "var(--muted)", fontSize: small ? "0.84rem" : "0.95rem", marginTop: 8 }}>{label}</div>
      {hint && <div style={{ color: "var(--muted-2)", fontSize: "0.76rem", marginTop: 6 }}>{hint}</div>}
    </div>
  );
}
