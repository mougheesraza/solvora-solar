// src/sections/Contact.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { BUSINESS, whatsappLink } from "../config/business.js";
import BookButton from "../components/BookButton.jsx";

export default function Contact({ heading = true }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="section" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        {heading && (
          <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 52px" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>Contact us</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>
              Talk to a real solar advisor. <span className="text-grad">Today.</span>
            </h2>
            <p className="lead" style={{ margin: "16px auto 0" }}>
              Send a message or grab a live slot on the calendar. Either way, a human gets back
              to you fast — no call-center, no pressure.
            </p>
          </div>
        )}

        {/* Quick contact methods */}
        <div className="contact-methods">
          <a href={BUSINESS.phoneHref} className="cm-card">
            <span className="cm-icon">📞</span>
            <span className="cm-label">Call us</span>
            <span className="cm-value">{BUSINESS.phone}</span>
          </a>
          <a href={BUSINESS.emailHref} className="cm-card">
            <span className="cm-icon">✉️</span>
            <span className="cm-label">Email</span>
            <span className="cm-value">{BUSINESS.email}</span>
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="cm-card">
            <span className="cm-icon">💬</span>
            <span className="cm-label">WhatsApp</span>
            <span className="cm-value">Chat now</span>
          </a>
          <div className="cm-card" style={{ cursor: "default" }}>
            <span className="cm-icon">📍</span>
            <span className="cm-label">Visit</span>
            <span className="cm-value" style={{ fontSize: "0.85rem", lineHeight: 1.4 }}>{BUSINESS.address}</span>
          </div>
        </div>

        {/* Twin: form + calendar */}
        <div className="contact-twin">
          {/* Lead form */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            style={{ padding: "clamp(24px, 3vw, 38px)", display: "flex", flexDirection: "column" }}
          >
            <div style={{ marginBottom: 22 }}>
              <span className="eyebrow">Send a message</span>
              <h3 style={{ fontSize: "1.5rem", marginTop: 8 }}>Request your free proposal</h3>
            </div>

            {sent ? (
              <div style={successBox}>
                <div style={{ fontSize: "2.4rem", marginBottom: 10 }}>☀️</div>
                <h4 style={{ fontSize: "1.25rem", marginBottom: 8 }}>Thanks, {form.name || "there"}!</h4>
                <p style={{ color: "var(--muted)", marginBottom: 20 }}>
                  Your request is in. A solar advisor will reach out shortly — or skip the wait and
                  book a slot on the calendar.
                </p>
                <BookButton variant="primary" block>Book a time now →</BookButton>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
                <Field label="Full name">
                  <input style={inp} value={form.name} onChange={update("name")} required placeholder="Jane Doe" />
                </Field>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <Field label="Email">
                    <input style={inp} type="email" value={form.email} onChange={update("email")} required placeholder="jane@email.com" />
                  </Field>
                  <Field label="Phone">
                    <input style={inp} type="tel" value={form.phone} onChange={update("phone")} placeholder="(555) 000-0000" />
                  </Field>
                </div>
                <Field label="How can we help?">
                  <textarea
                    style={{ ...inp, minHeight: 110, resize: "vertical" }}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell us about your home, roof or average electric bill…"
                  />
                </Field>
                <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: 4 }}>
                  Get my free proposal
                </button>
                <p style={{ fontSize: "0.8rem", color: "var(--muted-2)", textAlign: "center" }}>
                  No spam. We only use your details to prepare your solar estimate.
                </p>
              </form>
            )}
          </motion.div>

          {/* Embedded booking calendar — twin */}
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            style={{ padding: "clamp(24px, 3vw, 38px)", display: "flex", flexDirection: "column" }}
          >
            <div style={{ marginBottom: 22 }}>
              <span className="eyebrow" style={{ color: "var(--gold-deep)" }}>Book instantly</span>
              <h3 style={{ fontSize: "1.5rem", marginTop: 8 }}>Pick a consultation slot</h3>
            </div>
            <div style={calWrap}>
              <iframe
                src={BUSINESS.bookingUrl}
                title="Book a solar consultation"
                loading="lazy"
                style={{ width: "100%", height: "100%", border: "0", display: "block" }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-methods {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 40px;
        }
        .cm-card {
          background: var(--surface);
          border: 1px solid var(--line);
          border-radius: var(--r-md);
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          text-decoration: none;
          transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
        }
        a.cm-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
          border-color: var(--emerald-400);
        }
        .cm-icon { font-size: 1.5rem; }
        .cm-label {
          font-family: var(--font-data);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted-2);
          margin-top: 6px;
        }
        .cm-value { font-weight: 600; color: var(--ink); }
        .contact-twin {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          align-items: stretch;
        }
        @media (max-width: 900px) {
          .contact-methods { grid-template-columns: 1fr 1fr; }
          .contact-twin { grid-template-columns: 1fr; }
        }
        @media (max-width: 480px) {
          .contact-methods { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: "block" }}>
      <span style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "var(--ink)", marginBottom: 6 }}>{label}</span>
      {children}
    </label>
  );
}

const inp = {
  width: "100%",
  fontFamily: "var(--font-body)",
  fontSize: "0.96rem",
  padding: "12px 14px",
  borderRadius: "var(--r-sm)",
  border: "1px solid var(--line-strong)",
  background: "var(--bg)",
  color: "var(--ink)",
  outline: "none",
};

const calWrap = {
  flex: 1,
  minHeight: 560,
  borderRadius: "var(--r-md)",
  overflow: "hidden",
  border: "1px solid var(--line)",
  background: "var(--bg)",
};

const successBox = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  padding: "30px 10px",
};
