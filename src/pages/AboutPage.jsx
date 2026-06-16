// src/pages/AboutPage.jsx
import PageHero from "../components/PageHero.jsx";
import About from "../sections/About.jsx";
import SuccessStories from "../sections/SuccessStories.jsx";
import Testimonials from "../sections/Testimonials.jsx";
import BookingSection from "../components/BookingSection.jsx";
import FinalCTA from "../sections/FinalCTA.jsx";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Solvora"
        title="The clean-energy company built like a"
        highlight="tech company."
        subtitle="Transparent numbers, beautiful hardware and systems engineered to pay you back for decades. Meet the team putting the math first."
      />
      <About heading={false} />
      <SuccessStories />
      <Testimonials />
      <BookingSection variant="full" />
      <FinalCTA />
    </>
  );
}
