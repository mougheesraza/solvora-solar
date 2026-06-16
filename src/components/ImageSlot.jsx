// src/components/ImageSlot.jsx
import { useState } from "react";

/**
 * Renders an image, but if the file is missing it shows a branded
 * placeholder of the exact same dimensions so the layout never breaks.
 *
 * Pass the same `src` path you document in the image guide. Drop the real
 * file into /public/images/ and it appears automatically.
 */
export default function ImageSlot({
  src,
  alt = "",
  ratio = "4 / 3",
  label,
  rounded = "var(--r-lg)",
  className = "",
  style = {},
  eager = false,
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: ratio,
        borderRadius: rounded,
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #eaf3ee 0%, #e3eef8 55%, #fbf3df 100%)",
        ...style,
      }}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            gap: 8,
            color: "var(--emerald-700)",
            textAlign: "center",
            padding: 16,
          }}
        >
          <SunMark />
          <span
            style={{
              fontFamily: "var(--font-data)",
              fontSize: "0.78rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
              opacity: 0.75,
            }}
          >
            {label || alt || "Solvora image"}
          </span>
        </div>
      )}
    </div>
  );
}

function SunMark() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <circle cx="22" cy="24" r="8" fill="var(--gold)" opacity="0.9" />
      <g stroke="var(--emerald-600)" strokeWidth="2.4" strokeLinecap="round" opacity="0.7">
        <line x1="22" y1="5" x2="22" y2="11" />
        <line x1="8" y1="11" x2="12" y2="15" />
        <line x1="36" y1="11" x2="32" y2="15" />
        <line x1="3" y1="24" x2="9" y2="24" />
        <line x1="41" y1="24" x2="35" y2="24" />
      </g>
    </svg>
  );
}
