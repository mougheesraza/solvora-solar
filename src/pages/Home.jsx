// src/pages/Home.jsx
import Hero from "../sections/Hero.jsx";
import Calculator from "../sections/Calculator.jsx";
import Incentives from "../sections/Incentives.jsx";
import Solutions from "../sections/Solutions.jsx";
import WhySolar from "../sections/WhySolar.jsx";
import Process from "../sections/Process.jsx";
import BeforeAfter from "../sections/BeforeAfter.jsx";
import SuccessStories from "../sections/SuccessStories.jsx";
import Testimonials from "../sections/Testimonials.jsx";
import ServiceAreas from "../sections/ServiceAreas.jsx";
import BookingSection from "../components/BookingSection.jsx";
import About from "../sections/About.jsx";
import Contact from "../sections/Contact.jsx";
import FinalCTA from "../sections/FinalCTA.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Calculator />
      <Incentives />
      <Solutions />
      <WhySolar />
      <Process />
      <BeforeAfter />
      <SuccessStories />
      <Testimonials />
      <ServiceAreas />
      <BookingSection variant="full" />
      <About />
      <Contact />
      <FinalCTA />
    </>
  );
}
