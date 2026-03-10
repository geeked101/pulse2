
import React from 'react';
import { APP_NAME } from '../constants';
import heroVideo from '../assets/bg.mp4';

const HeroSection: React.FC = () => {
  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      window.scrollTo({
        top: pricingSection.offsetTop - 70, // Adjust for fixed navbar
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      {/* Content */}
      <div className="relative z-10 p-4 container mx-auto animate-fade-in-up">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6 font-poppins">
          <span className="text-pulse-yellow">FEEL THE</span> <span className="text-pulse-red">PULSE</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto">
          Unleash your potential at {APP_NAME}. State-of-the-art equipment, dynamic classes, and a community that inspires.
        </p>
        <div className="space-x-0 space-y-4 sm:space-x-4 sm:space-y-0">
          <button
            onClick={scrollToPricing}
            className="bg-pulse-red hover:bg-red-700 text-white font-semibold py-4 px-10 rounded-lg text-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
          >
            Join The Movement
          </button>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              const aboutSection = document.getElementById('about');
              if (aboutSection) window.scrollTo({ top: aboutSection.offsetTop - 70, behavior: 'smooth' });
            }}
            className="bg-transparent border-2 border-pulse-yellow hover:bg-pulse-yellow hover:text-pulse-dark text-pulse-yellow font-semibold py-4 px-10 rounded-lg text-lg transition duration-300 ease-in-out transform hover:scale-105 inline-block"
          >
            Learn More
          </a>
        </div>
      </div>
      {/* Optional: Subtle animated element */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
        <svg className="w-8 h-8 text-pulse-yellow animate-bounce" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 9l-7 7-7-7"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
