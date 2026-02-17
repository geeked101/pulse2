
import React from 'react';
import SectionWrapper from './SectionWrapper';
import PricingCard from './PricingCard';
import { PRICING_PACKAGES } from '../constants';
import { PricingPackage } from '../types';

const PricingSection: React.FC = () => {
  const currentMonth = new Date().getMonth(); // 0 for Jan, ..., 6 for July

  return (
    <SectionWrapper id="pricing" title="Membership Plans" subtitle="Choose Your Path to Peak Performance. Fuel Your Fire." bgClassName="bg-neutral-900">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
        {PRICING_PACKAGES.map((pkg: PricingPackage) => {
          let isOfferActiveForThisPackage = false;
          if (pkg.isLimitedTime && pkg.validMonths) {
            isOfferActiveForThisPackage = pkg.validMonths.includes(currentMonth);
          }
          
          return (
            <PricingCard 
              key={pkg.id} 
              packageInfo={pkg} 
              isOfferCurrentlyActive={isOfferActiveForThisPackage}
            />
          );
        })}
      </div>
      <p className="text-center mt-12 text-gray-400">
        All memberships are subject to terms and conditions. Special offers may have additional restrictions.
        <br />
        Need help choosing? <a href="#contact" className="text-pulse-yellow hover:text-pulse-red underline font-semibold">Contact us</a> for a consultation!
      </p>
    </SectionWrapper>
  );
};

export default PricingSection;
