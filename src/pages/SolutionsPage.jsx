// src/pages/SolutionsPage.jsx
import PageHero from "../components/PageHero.jsx";
import Solutions from "../sections/Solutions.jsx";
import Process from "../sections/Process.jsx";
import WhySolar from "../sections/WhySolar.jsx";
import BookingSection from "../components/BookingSection.jsx";
import FinalCTA from "../sections/FinalCTA.jsx";

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solar solutions"
        title="Systems engineered for"
        highlight="every roof and budget."
        subtitle="From rooftop residential arrays to commercial, battery, EV and off-grid systems — explore the full range of clean-energy solutions we design, install and monitor."
      />
      <Solutions heading={false} />
      <WhySolar />
      <Process />
      <BookingSection variant="full" />
      <FinalCTA />
    </>
  );
}
