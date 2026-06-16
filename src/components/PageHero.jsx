// src/components/PageHero.jsx
import { motion } from "framer-motion";
import BookButton from "./BookButton.jsx";

/**
 * Compact branded banner for inner pages. Keeps the homepage hero unique
 * while giving sub-pages a consistent, premium header.
 */
export default function PageHero({ eyebrow, title, highlight, subtitle, showCta = true }) {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, var(--emerald-900) 0%, var(--emerald-700) 100%)",
        color: "#eaf5f0",
        position: "relative",
        overflow: "hidden",
        padding: "clamp(110px, 16vw, 160px) 0 clamp(56px, 8vw, 84px)",
      }}
    >
      <span className="sun-arc" style={{ width: 560, height: 560, right: "-8%", top: "-26%", opacity: 0.5 }} />
      <div className="container" style={{ position: "relative", zIndex: 1, maxWidth: 820 }}>
        <motion.span
          className="eyebrow"
          style={{ color: "var(--gold)" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {eyebrow}
        </motion.span>
        <motion.h1
          className="h-display"
          style={{ color: "#fff", fontSize: "clamp(2.2rem, 5.4vw, 3.6rem)", marginTop: 16, lineHeight: 1.05 }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06 }}
        >
          {title} {highlight && <span style={{ color: "var(--gold)" }}>{highlight}</span>}
        </motion.h1>
        {subtitle && (
          <motion.p
            style={{ color: "#b7d5c9", fontSize: "1.12rem", marginTop: 18, maxWidth: "60ch", lineHeight: 1.7 }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            {subtitle}
          </motion.p>
        )}
        {showCta && (
          <motion.div
            style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 30 }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <BookButton variant="gold" size="lg">Book a consultation</BookButton>
            <BookButton variant="outline-light" size="lg">Get a free quote</BookButton>
          </motion.div>
        )}
      </div>
    </section>
  );
}
