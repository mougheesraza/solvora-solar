// src/config/business.js
// =============================================================
//  SINGLE EDIT POINT
//  Change every client-specific detail here. Nothing in the rest
//  of the codebase needs to be touched to re-brand this site.
// =============================================================

export const BUSINESS = {
  name: "Solvora",
  tagline: "Smart Solar Solutions",
  legalName: "Solvora Energy LLC",

  // --- Contact ---
  phone: "(415) 555-0192",
  phoneHref: "tel:+14155550192",
  whatsapp: "14155550192", // digits only, used in https://wa.me/<number>
  email: "hello@solvora.energy",
  emailHref: "mailto:hello@solvora.energy",

  // --- Location / service area ---
  address: "2200 Solaris Way, Suite 400, Austin, TX 78701",
  serviceArea: "Austin · Dallas · Houston · San Antonio · Phoenix",
  serviceRegions: [
    "Austin Metro",
    "Dallas–Fort Worth",
    "Greater Houston",
    "San Antonio",
    "Phoenix Valley",
    "El Paso",
  ],

  // --- Booking (HuboWeb calendar embed) ---
  bookingUrl: "https://api.huboweb.com/widget/booking/oKxvhghQdF51JzWfdODe",

  // --- Hours ---
  hours: [
    { day: "Mon – Fri", time: "8:00 AM – 7:00 PM" },
    { day: "Saturday", time: "9:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Consultations by appointment" },
  ],

  // --- Trust / proof ---
  stats: {
    installs: "3,400+",
    avgBillCut: "92%",
    co2Saved: "61,000 t",
    rating: "4.9",
    reviews: "1,280",
    warrantyYears: "25",
  },

  certifications: [
    "NABCEP Certified",
    "Tesla Powerwall Certified",
    "Licensed & Insured TX #SOL-44821",
    "Better Business Bureau A+",
  ],

  social: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
};

// WhatsApp helper link
export const whatsappLink = (text = "Hi Solvora, I'd like to learn about going solar.") =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
