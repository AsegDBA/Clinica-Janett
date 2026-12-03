// src/pages/home/HomePage.jsx
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Services from './components/Services';
import SpecialtiesDetail from './components/SpecialtiesDetail';
import AboutUs from './components/AboutUs';
import ClinicalCases from './components/ClinicalCases';
import CasePhases from './components/CasePhases';
import ContactSection from './components/ContactSection';

export default function HomePage() {
  return (
    <main>
      <div id="inicio">
        <Hero />
      </div>
      <StatsBar />
      <Services />
      <SpecialtiesDetail />
      <AboutUs />
      <div id="casos">
        <ClinicalCases />
      </div>
      <CasePhases />
      <ContactSection />
    </main>
  );
}
