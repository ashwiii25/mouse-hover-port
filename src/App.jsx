import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import TimelineSection from './components/TimelineSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <div className="portfolio-app">
      <Navbar />
      <HeroSection />
      <div className="section-divider"></div>
      <AboutSection />
      <div className="section-divider"></div>
      <ProjectsSection />
      <div className="section-divider"></div>
      <SkillsSection />
      <div className="section-divider"></div>
      <TimelineSection />
      <div className="section-divider"></div>
      <ContactSection />
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
