// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BUSINESS } from "../config/business.js";
import BookButton from "./BookButton.jsx";

const LINKS = [
  { label: "Solutions", to: "/solutions" },
  { label: "Savings", to: "/#calculator" },
  { label: "Incentives", to: "/#incentives" },
  { label: "Process", to: "/#process" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname, hash]);

  // Handle hash links that point at homepage sections from any route
  const handleNav = (to) => (e) => {
    if (to.startsWith("/#")) {
      e.preventDefault();
      const id = to.slice(2);
      if (pathname === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/");
        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
      }
    }
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 90,
        transition: "all .3s ease",
        background: scrolled ? "rgba(246,250,248,.85)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
      }}
    >
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 74 }}
      >
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 11 }} aria-label="Solvora home">
          <Logo />
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.32rem", letterSpacing: "-0.03em" }}>
            {BUSINESS.name}
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {LINKS.map((l) =>
            l.to.startsWith("/#") ? (
              <a key={l.label} href={l.to} onClick={handleNav(l.to)} className="nav-link">
                {l.label}
              </a>
            ) : (
              <Link key={l.label} to={l.to} className="nav-link">
                {l.label}
              </Link>
            )
          )}
        </nav>

        <div className="nav-actions">
          <a href={BUSINESS.phoneHref} className="nav-phone num">
            {BUSINESS.phone}
          </a>
          <BookButton variant="primary">Book consultation</BookButton>
          <button
            className="nav-burger"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span style={{ transform: open ? "rotate(45deg) translate(4px,4px)" : "none" }} />
            <span style={{ opacity: open ? 0 : 1 }} />
            <span style={{ transform: open ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className="nav-drawer" data-open={open}>
        <div className="container" style={{ paddingBlock: 18, display: "grid", gap: 6 }}>
          {LINKS.map((l) =>
            l.to.startsWith("/#") ? (
              <a key={l.label} href={l.to} onClick={handleNav(l.to)} className="drawer-link">
                {l.label}
              </a>
            ) : (
              <Link key={l.label} to={l.to} className="drawer-link">
                {l.label}
              </Link>
            )
          )}
          <a href={BUSINESS.phoneHref} className="drawer-link num">📞 {BUSINESS.phone}</a>
          <BookButton variant="primary" block size="lg">Book consultation</BookButton>
        </div>
      </div>

      <style>{`
        .nav-link {
          font-family: var(--font-body);
          font-weight: 500;
          font-size: .96rem;
          color: var(--ink);
          padding: 8px 4px;
          position: relative;
          transition: color .2s;
        }
        .nav-link::after {
          content: ""; position: absolute; left: 4px; right: 4px; bottom: 2px;
          height: 2px; background: var(--emerald-400); border-radius: 2px;
          transform: scaleX(0); transform-origin: left; transition: transform .25s;
        }
        .nav-link:hover { color: var(--emerald-600); }
        .nav-link:hover::after { transform: scaleX(1); }
        .nav-desktop { display: flex; align-items: center; gap: 26px; }
        .nav-actions { display: flex; align-items: center; gap: 16px; }
        .nav-phone {
          font-weight: 600; font-size: .95rem; color: var(--emerald-700);
        }
        .nav-burger {
          display: none; width: 42px; height: 42px; border-radius: 12px;
          border: 1px solid var(--line-strong); background: var(--surface);
          flex-direction: column; align-items: center; justify-content: center; gap: 5px;
        }
        .nav-burger span {
          width: 20px; height: 2px; background: var(--ink); border-radius: 2px;
          transition: all .25s ease;
        }
        .nav-drawer {
          overflow: hidden; max-height: 0; transition: max-height .35s ease;
          background: rgba(246,250,248,.97); backdrop-filter: blur(14px);
          border-bottom: 1px solid transparent;
        }
        .nav-drawer[data-open="true"] { max-height: 460px; border-bottom-color: var(--line); }
        .drawer-link {
          font-family: var(--font-display); font-weight: 600; font-size: 1.05rem;
          padding: 12px 8px; border-radius: 12px; color: var(--ink);
        }
        .drawer-link:hover { background: var(--bg-2); }
        @media (max-width: 900px) {
          .nav-desktop, .nav-phone { display: none; }
          .nav-actions .btn { display: none; }
          .nav-burger { display: flex; }
        }
      `}</style>
    </header>
  );
}

function Logo() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
      <rect width="38" height="38" rx="11" fill="var(--emerald-900)" />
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
