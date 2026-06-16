// src/sections/Testimonials.jsx
import { motion } from "framer-motion";
import { useState } from "react";
import ImageSlot from "../components/ImageSlot.jsx";
import { BUSINESS } from "../config/business.js";

const videos = [
  { name: "Maya & Daniel", role: "Homeowners · Austin", thumb: "/images/testimonial-1.jpg" },
  { name: "Priya Nair", role: "Café owner · Houston", thumb: "/images/testimonial-2.jpg" },
  { name: "Greg Holloway", role: "Farm owner · Dallas", thumb: "/images/testimonial-3.jpg" },
];

const reviews = [
  { text: "Cleanest install I've seen. The crew treated our roof like their own and the app is addictive.", name: "Sarah K.", stars: 5 },
  { text: "Sales wasn't pushy — they showed me the math and let it speak. Bill went from $260 to $18.", name: "Marcus T.", stars: 5 },
  { text: "Battery kept us running through a 9-hour outage. Neighbors were in the dark; we didn't notice.", name: "Lena R.", stars: 5 },
  { text: "Handled every permit and incentive form. I signed twice and they did the rest.", name: "Omar D.", stars: 5 },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-end", justifyContent: "space-between", marginBottom: 44 }}>
          <div style={{ maxWidth: 560 }}>
            <span className="eyebrow">Testimonials</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>Loved by {BUSINESS.stats.reviews}+ homes & businesses.</h2>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="num" style={{ fontSize: "2.4rem", fontWeight: 800, color: "var(--gold-deep)" }}>{BUSINESS.stats.rating}<span style={{ fontSize: "1.1rem", color: "var(--muted)" }}>/5</span></div>
            <div style={{ color: "var(--gold)", letterSpacing: 2 }}>★★★★★</div>
            <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>Across Google & SolarReviews</div>
          </div>
        </div>

        {/* Video testimonials */}
        <div className="vid-grid">
          {videos.map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <VideoCard {...v} />
            </motion.div>
          ))}
        </div>

        {/* Written reviews */}
        <div className="rev-grid">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              className="card"
              style={{ padding: 22 }}
            >
              <div style={{ color: "var(--gold)", letterSpacing: 2, marginBottom: 10 }}>
                {"★".repeat(r.stars)}
              </div>
              <p style={{ color: "var(--ink)", fontSize: "0.96rem", lineHeight: 1.65, marginBottom: 14 }}>"{r.text}"</p>
              <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--emerald-700)" }}>— {r.name}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .vid-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 28px; }
        .rev-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        @media (max-width: 900px) {
          .vid-grid { grid-template-columns: 1fr; }
          .rev-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 540px) { .rev-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

function VideoCard({ name, role, thumb }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="card" style={{ overflow: "hidden", position: "relative" }}>
      <div style={{ position: "relative" }}>
        <ImageSlot src={thumb} alt={`${name} video testimonial`} ratio="4 / 3" rounded="0" label={`${name} — video`} />
        <button
          onClick={() => setPlaying(true)}
          aria-label={`Play ${name}'s testimonial`}
          style={{
            position: "absolute", inset: 0, display: "grid", placeItems: "center",
            background: playing ? "rgba(8,61,48,.4)" : "rgba(8,61,48,.18)", border: "none",
          }}
        >
          <span style={playBtn}>{playing ? "▮▮" : "▶"}</span>
        </button>
      </div>
      <div style={{ padding: "16px 18px" }}>
        <div style={{ fontWeight: 600, color: "var(--ink)" }}>{name}</div>
        <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{role}</div>
      </div>
    </div>
  );
}

const playBtn = {
  width: 60, height: 60, borderRadius: "50%", display: "grid", placeItems: "center",
  background: "rgba(255,255,255,.92)", color: "var(--emerald-700)", fontSize: "1.1rem",
  boxShadow: "var(--shadow-md)",
};
