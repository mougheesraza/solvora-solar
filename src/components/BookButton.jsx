// src/components/BookButton.jsx
import { useBooking } from "../context/BookingContext.jsx";

/**
 * Every booking CTA on the site uses this so no button is ever disconnected.
 * It always routes to the embedded calendar (in-page scroll or modal),
 * never opens a new tab and never redirects away.
 */
export default function BookButton({
  children,
  variant = "primary", // primary | gold | ghost | outline-light
  size = "",           // "" | lg
  block = false,
  icon,
  className = "",
  ...rest
}) {
  const { goToBooking } = useBooking();
  const cls = [
    "btn",
    `btn-${variant}`,
    size === "lg" ? "btn-lg" : "",
    block ? "btn-block" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" className={cls} onClick={goToBooking} {...rest}>
      {children}
      {icon && <span aria-hidden="true">{icon}</span>}
    </button>
  );
}
