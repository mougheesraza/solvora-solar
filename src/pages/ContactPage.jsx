// src/pages/ContactPage.jsx
import PageHero from "../components/PageHero.jsx";
import Contact from "../sections/Contact.jsx";
import ServiceAreas from "../sections/ServiceAreas.jsx";
import Incentives from "../sections/Incentives.jsx";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Let's talk about your"
        highlight="energy bill."
        subtitle="Call, message or book a live consultation slot. A real solar advisor will walk you through savings, incentives and next steps."
        showCta={false}
      />
      <Contact heading={false} />
      <Incentives />
      <ServiceAreas />
    </>
  );
}
