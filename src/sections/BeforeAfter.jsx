// src/sections/BeforeAfter.jsx
import { motion } from "framer-motion";
import ImageSlot from "../components/ImageSlot.jsx";
import BookButton from "../components/BookButton.jsx";

const projects = [
  { type: "Residential Home", img: "/images/project-home.jpg", before: "$312", after: "$24", size: "9.2 kW", prod: "13,400 kWh/yr" },
  { type: "Commercial Building", img: "/images/project-commercial.jpg", before: "$4,180", after: "$610", size: "84 kW", prod: "121,000 kWh/yr" },
  { type: "Warehouse", img: "/images/project-warehouse.jpg", before: "$7,950", after: "$880", size: "210 kW", prod: "318,000 kWh/yr" },
  { type: "Office Complex", img: "/images/project-office.jpg", before: "$2,640", after: "$190", size: "52 kW", prod: "76,500 kWh/yr" },
  { type: "Farm Installation", img: "/images/project-farm.jpg", before: "$1,520", after: "$0", size: "40 kW", prod: "62,000 kWh/yr" },
  { type: "Battery Upgrade", img: "/images/project-battery.jpg", before: "12 hr", after: "0 hr", size: "27 kWh", prod: "Outage downtime", isBackup: true },
];

export default function BeforeAfter() {
  return (
    <section id="transformations" className="section" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 52px" }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>Energy transformations</span>
          <h2 className="h-section" style={{ marginTop: 14 }}>Real bills. <span className="text-grad">Real reductions.</span></h2>
          <p className="lead" style={{ margin: "16px auto 0" }}>
            A look at what changed for properties like yours after switching on a Solvora system.
          </p>
        </div>

        <div className="ba-grid">
          {projects.map((p, i) => (
            <motion.article
              key={p.type}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="card"
              style={{ overflow: "hidden" }}
            >
              <ImageSlot src={p.img} alt={`${p.type} solar project`} ratio="16 / 10" rounded="0" label={p.type} />
              <div style={{ padding: "20px 22px 24px" }}>
                <h3 style={{ fontSize: "1.1rem", marginBottom: 14 }}>{p.type}</h3>
                <div style={flipRow}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "0.72rem", color: "var(--muted-2)", letterSpacing: "0.06em", fontFamily: "var(--font-data)" }}>
                      {p.isBackup ? "OUTAGE BEFORE" : "BILL BEFORE"}
                    </div>
                    <div className="num" style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--muted)", textDecoration: "line-through", textDecorationColor: "var(--line-strong)" }}>
                      {p.before}
                    </div>
                  </div>
                  <span style={arrow}>→</span>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "0.72rem", color: "var(--emerald-600)", letterSpacing: "0.06em", fontFamily: "var(--font-data)" }}>
                      {p.isBackup ? "OUTAGE AFTER" : "BILL AFTER"}
                    </div>
                    <div className="num" style={{ fontSize: "1.7rem", fontWeight: 800, color: "var(--emerald-600)" }}>
                      {p.after}
                    </div>
                  </div>
                </div>
                <div style={metaRow}>
                  <span><strong className="num">{p.size}</strong> system</span>
                  <span style={{ color: "var(--muted)" }}>{p.prod}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 44 }}>
          <BookButton variant="primary" size="lg">See what I'd save →</BookButton>
        </div>
      </div>

      <style>{`
        .ba-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        @media (max-width: 900px) { .ba-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .ba-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

const flipRow = {
  display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
  background: "var(--bg)", borderRadius: "var(--r-md)", padding: "16px 18px",
};
const arrow = { color: "var(--gold-deep)", fontSize: "1.3rem", fontWeight: 700 };
const metaRow = {
  display: "flex", justifyContent: "space-between", marginTop: 14,
  fontSize: "0.85rem", color: "var(--ink)",
  fontFamily: "var(--font-data)",
};
