import React from 'react';
import './index.css';

import Hero from './components/Hero';
import LogoStrip from './components/LogoStrip';
import ProblemSection from './components/ProblemSection';
import HowItWorksSection from './components/HowItWorksSection';
import UseCaseGrid from './components/UseCaseGrid';
import ProofOfWorkSection from './components/ProofOfWorkSection';
import DemoVideoSection from './components/DemoVideoSection';
import ResultsSection from './components/ResultsSection';
import PricingSection from './components/PricingSection';
import Testimonials from './components/Testimonials';
import ConsultationBooking from './components/ConsultationBooking';
import FaqSection from './components/FaqSection';
import FinalCtaSection from './components/FinalCtaSection';
import NovaChatWidget from './components/NovaChatWidget';

function App() {
  return (
    <div className="app-container">
      <Hero />
      <LogoStrip />
      <ProblemSection />
      <HowItWorksSection />
      <UseCaseGrid />
      <ProofOfWorkSection />
      <DemoVideoSection />
      <ResultsSection />
      <PricingSection />
      <Testimonials />
      <ConsultationBooking />
      <FaqSection />
      <FinalCtaSection />
      <NovaChatWidget />
    </div>
  );
}

export default App;
