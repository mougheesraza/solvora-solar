// src/sections/Solutions.jsx
import { motion } from "framer-motion";
import ImageSlot from "../components/ImageSlot.jsx";
import BookButton from "../components/BookButton.jsx";

export const SOLUTIONS = [
  {
    id: "residential",
    icon: "🏡",
    title: "Residential Solar",
    img: "/images/solution-residential.jpg",
    desc: "Rooftop systems sized to your home and usage — quietly cutting your bill from day one.",
    features: ["Custom roof design", "Premium tier-1 panels", "Sleek low-profile racking"],
  },
  {
    id: "commercial",
    icon: "🏢",
    title: "Commercial Solar",
    img: "/images/solution-commercial.jpg",
    desc: "Reduce operating costs and demand charges with rooftop, carport or ground-mount arrays.",
    features: ["Demand-charge offset", "Accelerated depreciation", "Scalable to any roof"],
  },
  {
    id: "battery",
    icon: "🔋",
    title: "Battery Storage",
    img: "/images/solution-battery.jpg",
    desc: "Store daytime solar and stay powered through outages with smart home batteries.",
    features: ["Whole-home backup", "Time-of-use savings", "Powerwall certified"],
  },
  {
    id: "ev",
    icon: "⚡",
    title: "EV Charging",
    img: "/images/solution-ev.jpg",
    desc: "Charge your vehicle on sunshine with integrated Level 2 chargers and smart scheduling.",
    features: ["Solar-powered charging", "Level 2 fast charge", "App-scheduled sessions"],
  },
  {
    id: "offgrid",
    icon: "🌄",
    title: "Off-Grid Systems",
    img: "/images/solution-offgrid.jpg",
    desc: "Full energy independence for remote homes, cabins and farms — no utility required.",
    features: ["Autonomous power", "Battery + generator ready", "Farm & cabin scale"],
  },
  {
    id: "monitoring",
    icon: "📡",
    title: "Monitoring Systems",
    img: "/images/solution-monitoring.jpg",
    desc: "See every kilowatt in real time, with proactive alerts and lifetime performance tracking.",
    features: ["Real-time dashboard", "Fault alerts", "Production guarantees"],
  },
];

export default function Solutions({ heading = true }) {
  return (
    <section id="solutions" className="section">
      <div className="container">
        {heading && (
          <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 52px" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Solar solutions</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>
              One partner for every part of your energy.
            </h2>
            <p className="lead" style={{ margin: "16px auto 0" }}>
              From the first panel to battery backup, EV charging and live monitoring —
              {" "}designed, installed and supported under one roof.
            </p>
          </div>
        )}

        <div className="sol-grid">
          {SOLUTIONS.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className="card sol-card"
            >
              <ImageSlot src={s.img} alt={s.title} ratio="16 / 10" rounded="0" label={s.title} />
              <div style={{ padding: "22px 24px 26px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 10 }}>
                  <span style={solIcon}>{s.icon}</span>
                  <h3 style={{ fontSize: "1.22rem" }}>{s.title}</h3>
                </div>
                <p style={{ color: "var(--muted)", fontSize: "0.96rem", marginBottom: 16 }}>{s.desc}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px", display: "grid", gap: 8 }}>
                  {s.features.map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: "0.9rem", color: "var(--ink)" }}>
                      <Check /> {f}
                    </li>
                  ))}
                </ul>
                <BookButton variant="ghost" block>Request this solution</BookButton>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <style>{`
        .sol-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        .sol-card { overflow: hidden; transition: transform .3s, box-shadow .3s; }
        .sol-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
        @media (max-width: 900px) { .sol-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .sol-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

const solIcon = {
  width: 40, height: 40, borderRadius: 12, display: "grid", placeItems: "center",
  background: "linear-gradient(135deg, #eafaf3, #e3eef8)", fontSize: "1.2rem",
};

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="8" cy="8" r="8" fill="var(--emerald-400)" opacity="0.18" />
      <path d="M4.5 8.2l2.2 2.2 4.8-4.8" stroke="var(--emerald-600)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
