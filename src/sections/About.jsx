// src/sections/About.jsx
import { motion } from "framer-motion";
import ImageSlot from "../components/ImageSlot.jsx";
import BookButton from "../components/BookButton.jsx";
import { BUSINESS } from "../config/business.js";

const VALUES = [
  {
    icon: "◎",
    title: "Engineering first",
    body: "Every system is modeled panel-by-panel for your roof, shading and usage — not a generic quote off a map.",
  },
  {
    icon: "↗",
    title: "Savings you can verify",
    body: "We show the math: production, offset and payback, in writing, before you ever sign anything.",
  },
  {
    icon: "♺",
    title: "Built for 25+ years",
    body: "Tier-1 hardware, certified installs and a workmanship warranty that outlasts the loan.",
  },
];

const TEAM = [
  { name: "Maya Reyes", role: "Founder & CEO", img: "/images/team-1.jpg" },
  { name: "Daniel Okafor", role: "Head of Engineering", img: "/images/team-2.jpg" },
  { name: "Priya Nair", role: "Lead Solar Designer", img: "/images/team-3.jpg" },
  { name: "Liam Carter", role: "Install Operations", img: "/images/team-4.jpg" },
];

export default function About({ heading = true }) {
  return (
    <section id="about" className="section">
      <div className="container">
        {heading && (
          <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 56px" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>About Solvora</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>
              A clean-energy company that acts like a <span className="text-grad">technology company.</span>
            </h2>
            <p className="lead" style={{ margin: "16px auto 0" }}>
              We started Solvora to make going solar feel less like a contractor visit and more
              like an upgrade — transparent numbers, beautiful hardware, and a system that quietly
              pays you back for decades.
            </p>
          </div>
        )}

        {/* Story + mission split */}
        <div className="about-split">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <ImageSlot
              src="/images/about-team.jpg"
              alt="The Solvora solar design and installation team"
              ratio="4 / 3"
              label="About — team / install hero"
              rounded
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <span className="eyebrow">Our mission</span>
            <h3 className="h-display" style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.4rem)", marginTop: 12 }}>
              Make clean energy the obvious financial choice.
            </h3>
            <p style={{ color: "var(--muted)", marginTop: 16, lineHeight: 1.75 }}>
              Since day one we've installed {BUSINESS.stats.installs} systems and helped families and
              businesses cut bills by up to {BUSINESS.stats.avgBillCut}. Every project keeps power
              cleaner, bills lower and roughly {BUSINESS.stats.co2Saved} of CO₂ out of the air.
            </p>
            <p style={{ color: "var(--muted)", marginTop: 14, lineHeight: 1.75 }}>
              Our sustainability vision is simple: design systems so good they sell themselves on the
              numbers, then back them for {BUSINESS.stats.warrantyYears} years.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
              <BookButton variant="primary">Book a consultation</BookButton>
              <BookButton variant="ghost">Request a proposal</BookButton>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="about-values">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              className="card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ padding: 28 }}
            >
              <span style={valueIcon}>{v.icon}</span>
              <h4 style={{ fontSize: "1.18rem", margin: "16px 0 8px" }}>{v.title}</h4>
              <p style={{ color: "var(--muted)", fontSize: "0.96rem", lineHeight: 1.65 }}>{v.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Team */}
        <div style={{ textAlign: "center", marginTop: 72, marginBottom: 32 }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>The team</span>
          <h3 className="h-section" style={{ marginTop: 12, fontSize: "clamp(1.6rem, 3vw, 2.1rem)" }}>
            People who actually love this stuff
          </h3>
        </div>
        <div className="team-grid">
          {TEAM.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              style={{ textAlign: "center" }}
            >
              <div style={{ borderRadius: "var(--r-lg)", overflow: "hidden", marginBottom: 14 }}>
                <ImageSlot src={m.img} alt={m.name} ratio="1 / 1" label={`Team — ${m.name}`} />
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.05rem" }}>{m.name}</div>
              <div style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: 2 }}>{m.role}</div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div className="cert-band">
          {BUSINESS.certifications.map((c) => (
            <span key={c} className="chip" style={{ background: "#fff" }}>✓ {c}</span>
          ))}
        </div>
      </div>

      <style>{`
        .about-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 56px;
          align-items: center;
        }
        .about-values {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 64px;
        }
        .team-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        .cert-band {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
          margin-top: 56px;
        }
        @media (max-width: 900px) {
          .about-split { grid-template-columns: 1fr; gap: 32px; }
          .about-values { grid-template-columns: 1fr; }
          .team-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </section>
  );
}

const valueIcon = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 48,
  height: 48,
  borderRadius: 14,
  background: "#e6f4ee",
  color: "var(--emerald-600)",
  fontSize: "1.4rem",
};
