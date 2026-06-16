// src/sections/Process.jsx
import { motion } from "framer-motion";
import BookButton from "../components/BookButton.jsx";

const steps = [
  { n: "01", title: "Consultation", body: "We learn your goals, review your bills and answer every question — free, by phone or video.", days: "Day 1" },
  { n: "02", title: "Site assessment", body: "An advisor evaluates your roof, shading and electrical panel to design the ideal system.", days: "Week 1" },
  { n: "03", title: "Proposal & incentives", body: "You receive a clear proposal with savings, financing options and every incentive you qualify for.", days: "Week 1–2" },
  { n: "04", title: "Installation", body: "Our certified crew installs your system in a day or two, with permits and inspections handled.", days: "Week 3–5" },
  { n: "05", title: "Activation & monitoring", body: "We flip the switch, connect your monitoring app, and your meter starts spinning backward.", days: "Week 6" },
];

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 56px" }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>How it works</span>
          <h2 className="h-section" style={{ marginTop: 14 }}>From sunshine to savings in five steps.</h2>
          <p className="lead" style={{ margin: "16px auto 0" }}>
            A guided, transparent process — you'll always know exactly what's next.
          </p>
        </div>

        <div className="proc-rail">
          <div className="proc-line" aria-hidden="true" />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="proc-step"
            >
              <div className="proc-node">
                <span className="num">{s.n}</span>
              </div>
              <div className="card" style={{ padding: 22, marginTop: 18 }}>
                <span className="chip" style={{ marginBottom: 10 }}>{s.days}</span>
                <h3 style={{ fontSize: "1.12rem", marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.6 }}>{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 48 }}>
          <BookButton variant="primary" size="lg">Book your consultation</BookButton>
        </div>
      </div>

      <style>{`
        .proc-rail { position: relative; display: grid; grid-template-columns: repeat(5, 1fr); gap: 18px; }
        .proc-line { position: absolute; top: 26px; left: 8%; right: 8%; height: 2px;
          background: linear-gradient(90deg, var(--emerald-400), var(--sky), var(--gold)); opacity: .5; }
        .proc-node {
          width: 54px; height: 54px; border-radius: 50%; margin: 0 auto;
          display: grid; place-items: center; background: var(--surface);
          border: 2px solid var(--emerald-400); box-shadow: var(--shadow-sm);
          font-weight: 700; color: var(--emerald-700); position: relative; z-index: 1;
        }
        .proc-node .num { font-size: 1.05rem; }
        @media (max-width: 880px) {
          .proc-rail { grid-template-columns: 1fr; gap: 14px; }
          .proc-line { display: none; }
          .proc-step { display: grid; grid-template-columns: 54px 1fr; gap: 16px; align-items: start; }
          .proc-step .card { margin-top: 0; }
          .proc-node { margin: 0; }
        }
      `}</style>
    </section>
  );
}
