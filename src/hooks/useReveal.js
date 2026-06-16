// src/hooks/useReveal.js
import { useEffect, useRef } from "react";

/**
 * Adds the `is-visible` class to an element when it scrolls into view.
 * Pair with the `.reveal` CSS class. Respects reduced-motion automatically
 * because the CSS handles the no-motion case.
 *
 * Usage:
 *   const ref = useReveal();
 *   <div ref={ref} className="reveal">...</div>
 */
export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If IntersectionObserver is unavailable, just show it.
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px", ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return ref;
}
