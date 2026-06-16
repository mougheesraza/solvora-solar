// src/sections/FinalCTA.jsx
import { motion } from "framer-motion";
import BookButton from "../components/BookButton.jsx";
import { BUSINESS } from "../config/business.js";

export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="section"
      style={{
        background: "linear-gradient(135deg, var(--emerald-900) 0%, var(--emerald-700) 100%)",
        color: "#eaf5f0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ambient sun motifs */}
      <span className="sun-arc" style={{ width: 620, height: 620, left: "-12%", top: "-30%", opacity: 0.55 }} />
      <span className="sun-arc" style={{ width: 460, height: 460, right: "-8%", bottom: "-34%", opacity: 0.4 }} />

      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 820, margin: "0 auto" }}>
        <motion.span
          className="eyebrow"
          style={{ justifyContent: "center", color: "var(--gold)" }}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Start saving today
        </motion.span>

        <motion.h2
          className="h-display"
          style={{ color: "#fff", fontSize: "clamp(2.1rem, 5.2vw, 3.6rem)", marginTop: 18, lineHeight: 1.06 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.06 }}
        >
          Ready to stop overpaying <br />
          for <span style={{ color: "var(--gold)" }}>electricity?</span>
        </motion.h2>

        <motion.p
          style={{ color: "#b7d5c9", fontSize: "1.15rem", margin: "20px auto 0", maxWidth: "60ch", lineHeight: 1.7 }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12 }}
        >
          See your savings, lock in {new Date().getFullYear()} incentives, and switch to clean power
          backed by a {BUSINESS.stats.warrantyYears}-year warranty. It starts with one quick conversation.
        </motion.p>

        <motion.div
          style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", marginTop: 36 }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.18 }}
        >
          <BookButton variant="gold" size="lg">Calculate my savings</BookButton>
          <BookButton variant="outline-light" size="lg">Book solar consultation</BookButton>
          <BookButton variant="ghost" size="lg" className="cta-ghost-light">Request proposal</BookButton>
        </motion.div>

        <motion.div
          style={{ display: "flex", gap: 28, flexWrap: "wrap", justifyContent: "center", marginTop: 40, color: "#9ec3b6", fontSize: "0.9rem" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.24 }}
        >
          <span>★ {BUSINESS.stats.rating}/5 from {BUSINESS.stats.reviews} reviews</span>
          <span>· {BUSINESS.stats.installs} installs</span>
          <span>· {BUSINESS.stats.warrantyYears}-year warranty</span>
        </motion.div>
      </div>

      <style>{`
        .cta-ghost-light {
          background: transparent !important;
          color: #eaf5f0 !important;
          border: 1px solid rgba(255,255,255,.28) !important;
        }
        .cta-ghost-light:hover {
          background: rgba(255,255,255,.08) !important;
        }
      `}</style>
    </section>
  );
}
