
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import WhySection from './components/WhySection';
import ServicesSection from './components/ServicesSection';
import ApproachSection from './components/ApproachSection';
import ComplianceBenefits from './components/ComplianceBenefits';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Marquee />
      <WhySection />
      <ServicesSection />
      <ApproachSection />
      <ComplianceBenefits />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default App;
