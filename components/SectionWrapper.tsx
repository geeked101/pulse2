
import React from 'react';

interface SectionWrapperProps {
  id: string;
  title?: string;
  subtitle?: string;
  className?: string;
  bgClassName?: string;
  children: React.ReactNode;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, title, subtitle, className = '', bgClassName = 'bg-pulse-dark', children }) => {
  return (
    <section id={id} className={`py-20 md:py-32 ${bgClassName} ${className}`}>
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        {title && (
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-poppins text-pulse-yellow tracking-tight">
              {title.toUpperCase()}
            </h2>
            {subtitle && (
              <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
