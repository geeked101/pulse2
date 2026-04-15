
import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutUsSection from './components/AboutUsSection';
import ScheduleSection from './components/ScheduleSection';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactUsSection from './components/ContactUsSection';
import TrainersSection from './components/TrainersSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-pulse-dark">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <AboutUsSection />
        <TrainersSection />
        <ScheduleSection />
        <PricingSection />
{/* <TestimonialsSection /> */}
        <ContactUsSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;