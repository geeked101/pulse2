
import React from 'react';
import { PricingPackage } from '../types';

interface PricingCardProps {
  packageInfo: PricingPackage;
  isOfferCurrentlyActive?: boolean;
}

const CheckIcon: React.FC = () => (
  <svg className="w-5 h-5 text-pulse-yellow mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
  </svg>
);

import { CONTACT_INFO } from '../constants';

const PricingCard: React.FC<PricingCardProps> = ({ packageInfo, isOfferCurrentlyActive = false }) => {
  const { name, price, priceFrequency, features, isLimitedTime, highlight, ctaText = "Sign Up" } = packageInfo;

  const handleJoin = () => {
    const message = encodeURIComponent(`Hi! I'm interested in the ${name} package at The Pulse Fitness Gym.`);
    const phone = CONTACT_INFO.phone.replace(/\s+/g, ''); // Standardizing the phone number
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const cardBaseClasses = "flex flex-col rounded-xl shadow-2xl overflow-hidden transition-all duration-300 ease-in-out";
  const highlightClasses = highlight ? "border-4 border-pulse-yellow scale-105 bg-neutral-800 relative animate-pulse-subtle" : "bg-neutral-800 hover:shadow-pulse-red/30 hover:scale-[1.02]";
  const headerBg = highlight ? "bg-pulse-yellow" : "bg-pulse-red";
  const headerText = highlight ? "text-pulse-dark" : "text-white";
  const buttonBase = "w-full py-3 px-6 rounded-lg font-semibold text-lg transition duration-300 ease-in-out transform hover:scale-105";
  const buttonClasses = highlight ? `${buttonBase} bg-pulse-yellow text-pulse-dark hover:bg-yellow-300` : `${buttonBase} bg-pulse-red text-white hover:bg-red-700`;

  let offerMessage = "";
  if (isLimitedTime) {
    if (isOfferCurrentlyActive) {
      offerMessage = "Limited Time Offer! (May-July)";
    } else {
      offerMessage = "Seasonal Offer (Check back May-July)";
    }
  }

  return (
    <div className={`${cardBaseClasses} ${highlightClasses}`}>
      {isLimitedTime && isOfferCurrentlyActive && highlight && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-pulse-red text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10">
          🔥 OFFER! 🔥
        </div>
      )}
      <div className={`${headerBg} p-6 text-center`}>
        <h3 className={`text-2xl font-bold ${headerText} font-poppins`}>{name}</h3>
        {isLimitedTime && <p className={`text-sm mt-1 ${highlight ? 'text-red-700' : 'text-yellow-300'}`}>{offerMessage}</p>}
      </div>
      <div className="p-8 flex-grow flex flex-col">
        <div className="mb-6 text-center">
          <span className="text-3xl font-extrabold text-white mr-1">Ksh</span>
          <span className="text-5xl font-extrabold text-white">{price}</span>
          {priceFrequency && <span className="text-xl text-gray-400">{priceFrequency}</span>}
        </div>
        <ul className="space-y-3 mb-8 text-gray-300 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <CheckIcon />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <button className={buttonClasses} onClick={handleJoin}>
          {ctaText}
        </button>
      </div>
    </div>
  );
};

export default PricingCard;
