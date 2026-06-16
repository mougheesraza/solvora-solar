// src/sections/WhySolar.jsx
import { motion } from "framer-motion";
import ImageSlot from "../components/ImageSlot.jsx";
import BookButton from "../components/BookButton.jsx";

const reasons = [
  { icon: "📉", title: "Lower electric bills", body: "Lock in predictable energy costs and stop paying ever-rising utility rates." },
  { icon: "🔌", title: "Energy independence", body: "Generate and store your own power — less reliance on the grid and outages." },
  { icon: "🏠", title: "Higher property value", body: "Solar homes sell faster and for more, with the value exempt from extra tax." },
  { icon: "🌱", title: "Eco-friendly impact", body: "A typical system offsets tons of CO₂ a year — clean energy for the next generation." },
  { icon: "📈", title: "Long-term savings", body: "Decades of free sunlight after payback turn into pure return on investment." },
  { icon: "🛡️", title: "25-year assurance", body: "Industry-leading equipment, workmanship and production warranties on every install." },
];

export default function WhySolar() {
  return (
    <section id="why" className="section" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <div className="why-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            style={{ alignSelf: "center" }}
          >
            <span className="eyebrow">Why switch to solar</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>
              It's not a cost. <span className="text-grad">It's an asset.</span>
            </h2>
            <p className="lead" style={{ marginTop: 16 }}>
              Going solar replaces a lifetime of rising bills with an investment that pays
              you back — and keeps paying for decades.
            </p>
            <div style={{ marginTop: 22 }}>
              <ImageSlot src="/images/why-solar-home.jpg" alt="Modern home with rooftop solar at golden hour" ratio="16 / 11" label="Solar home at golden hour" />
            </div>
            <div style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <BookButton variant="primary" size="lg">Start saving today</BookButton>
              <BookButton variant="ghost" size="lg">Request proposal</BookButton>
            </div>
          </motion.div>

          <div className="why-cards">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                className="card"
                style={{ padding: 22 }}
              >
                <span style={whyIcon}>{r.icon}</span>
                <h3 style={{ fontSize: "1.08rem", margin: "12px 0 8px" }}>{r.title}</h3>
                <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.6 }}>{r.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .why-grid { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: clamp(28px, 4vw, 56px); }
        .why-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-content: center; }
        @media (max-width: 960px) {
          .why-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 460px) { .why-cards { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

const whyIcon = {
  width: 44, height: 44, borderRadius: 13, display: "grid", placeItems: "center",
  fontSize: "1.3rem", background: "linear-gradient(135deg, #eafaf3, #fff7e6)",
};
