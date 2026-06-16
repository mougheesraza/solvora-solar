// src/components/Footer.jsx
import { Link } from "react-router-dom";
import { BUSINESS, whatsappLink } from "../config/business.js";
import BookButton from "./BookButton.jsx";

export default function Footer() {
  return (
    <footer style={{ background: "var(--emerald-900)", color: "#dfeee8" }}>
      <div className="container" style={{ paddingBlock: "clamp(56px, 8vw, 88px)" }}>
        {/* CTA strip */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            paddingBottom: 48,
            marginBottom: 48,
            borderBottom: "1px solid rgba(255,255,255,.12)",
          }}
        >
          <div>
            <h3 style={{ color: "#fff", fontSize: "clamp(1.5rem, 1rem + 2vw, 2.1rem)" }}>
              Start generating your own power.
            </h3>
            <p style={{ color: "#aecdc1", marginTop: 8, maxWidth: "46ch" }}>
              Free assessment, transparent pricing, and a system engineered to last {BUSINESS.stats.warrantyYears}+ years.
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <BookButton variant="gold" size="lg">Book solar assessment</BookButton>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light btn-lg">
              WhatsApp us
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="foot-grid">
          <div style={{ maxWidth: 320 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <Logo />
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.3rem", color: "#fff" }}>
                {BUSINESS.name}
              </span>
            </div>
            <p style={{ color: "#a9c8bc", fontSize: "0.95rem", lineHeight: 1.7 }}>
              Engineering clean-energy systems for homes and businesses across the Sun Belt.
              Lower bills, real incentives, decades of independence.
            </p>
            <p style={{ color: "#86aa9d", fontSize: "0.85rem", marginTop: 16 }}>{BUSINESS.address}</p>
          </div>

          <FootCol title="Company">
            <Link to="/about" className="foot-link">About us</Link>
            <Link to="/solutions" className="foot-link">Solar solutions</Link>
            <a href="/#process" className="foot-link">How it works</a>
            <a href="/#stories" className="foot-link">Success stories</a>
            <Link to="/contact" className="foot-link">Contact</Link>
          </FootCol>

          <FootCol title="Solutions">
            <Link to="/solutions" className="foot-link">Residential solar</Link>
            <Link to="/solutions" className="foot-link">Commercial solar</Link>
            <Link to="/solutions" className="foot-link">Battery storage</Link>
            <Link to="/solutions" className="foot-link">EV charging</Link>
            <Link to="/solutions" className="foot-link">Off-grid systems</Link>
          </FootCol>

          <FootCol title="Get in touch">
            <a href={BUSINESS.phoneHref} className="foot-link num">{BUSINESS.phone}</a>
            <a href={BUSINESS.emailHref} className="foot-link">{BUSINESS.email}</a>
            <p style={{ color: "#86aa9d", fontSize: "0.85rem", marginTop: 8 }}>{BUSINESS.serviceArea}</p>
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              <Social href={BUSINESS.social.instagram} label="Instagram">IG</Social>
              <Social href={BUSINESS.social.linkedin} label="LinkedIn">in</Social>
              <Social href={BUSINESS.social.youtube} label="YouTube">▶</Social>
            </div>
          </FootCol>
        </div>

        {/* Certifications + legal */}
        <div
          style={{
            marginTop: 48,
            paddingTop: 28,
            borderTop: "1px solid rgba(255,255,255,.12)",
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {BUSINESS.certifications.map((c) => (
              <span
                key={c}
                style={{
                  fontFamily: "var(--font-data)",
                  fontSize: "0.76rem",
                  color: "#bcd9cd",
                  border: "1px solid rgba(255,255,255,.16)",
                  borderRadius: "var(--r-pill)",
                  padding: "6px 12px",
                }}
              >
                {c}
              </span>
            ))}
          </div>
          <p style={{ color: "#86aa9d", fontSize: "0.82rem" }}>
            © {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved.
          </p>
        </div>
      </div>

      <style>{`
        .foot-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
          gap: 40px;
        }
        .foot-link {
          display: block; color: #bcd9cd; font-size: .94rem; padding: 5px 0;
          transition: color .2s;
        }
        .foot-link:hover { color: var(--gold); }
        @media (max-width: 860px) { .foot-grid { grid-template-columns: 1fr 1fr; gap: 32px; } }
        @media (max-width: 520px) { .foot-grid { grid-template-columns: 1fr; } }
      `}</style>
    </footer>
  );
}

function FootCol({ title, children }) {
  return (
    <div>
      <h4 style={{ color: "#fff", fontSize: "0.82rem", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 14, fontFamily: "var(--font-data)" }}>
        {title}
      </h4>
      {children}
    </div>
  );
}

function Social({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        width: 38,
        height: 38,
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        border: "1px solid rgba(255,255,255,.2)",
        color: "#dfeee8",
        fontSize: "0.85rem",
        fontWeight: 600,
      }}
    >
      {children}
    </a>
  );
}

function Logo() {
  return (
    <svg width="34" height="34" viewBox="0 0 38 38" aria-hidden="true">
      <rect width="38" height="38" rx="11" fill="rgba(255,255,255,.08)" />
      <circle cx="19" cy="21" r="6.5" fill="var(--gold)" />
      <g stroke="var(--gold)" strokeWidth="2" strokeLinecap="round">
        <line x1="19" y1="6" x2="19" y2="10" />
        <line x1="8" y1="10" x2="11" y2="13" />
        <line x1="30" y1="10" x2="27" y2="13" />
        <line x1="5" y1="21" x2="9" y2="21" />
        <line x1="33" y1="21" x2="29" y2="21" />
      </g>
    </svg>
  );
}
