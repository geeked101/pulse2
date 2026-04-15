import React from 'react';
import { APP_NAME, CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const SocialIcon: React.FC<{ href: string, children: React.ReactNode, label: string }> = ({ href, children, label }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-gray-400 hover:text-pulse-yellow transition-all duration-300 transform hover:scale-110">
      {children}
    </a>
  );

  return (
    <footer className="bg-neutral-900 border-t border-white/5 text-gray-400 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left mb-12">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-pulse-yellow font-poppins">{APP_NAME}</h3>
            <p className="text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Ignite Your Potential. Feel the Beat of Your Strength at Kitisuru's premier fitness destination.
            </p>
            <div className="flex justify-center md:justify-start space-x-6 pt-2">
              <SocialIcon href={`https://instagram.com/${CONTACT_INFO.socials.instagram}`} label="Instagram">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </SocialIcon>
              <SocialIcon href={`https://tiktok.com/@${CONTACT_INFO.socials.tiktok}`} label="TikTok">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.9-.23-2.74.12-.69.31-1.27.87-1.62 1.54-.56.99-.61 2.22-.12 3.2.52 1.04 1.58 1.77 2.74 1.88 1.53.11 3.1-.9 3.52-2.32.23-.74.24-1.54.24-2.31z"/></svg>
              </SocialIcon>
            </div>
          </div>

          {/* Contact & Location */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Find Us</h4>
            <div className="text-sm space-y-2">
              <p className="flex items-center justify-center md:justify-start gap-2">
                <svg className="h-4 w-4 text-pulse-red" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                {CONTACT_INFO.address}
              </p>
              <p className="text-xs text-gray-500 pl-6 italic">{CONTACT_INFO.locationDetails}</p>
              <p className="flex items-center justify-center md:justify-start gap-2 pt-2">
                <svg className="h-4 w-4 text-pulse-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                {CONTACT_INFO.phone}
              </p>
              <p className="flex items-center justify-center md:justify-start gap-2">
                <svg className="h-4 w-4 text-pulse-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                {CONTACT_INFO.email}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation & Legal */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <nav>
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm">
              <li><a href="#home" className="hover:text-pulse-yellow transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-pulse-yellow transition-colors">About Us</a></li>
              <li><a href="#schedule" className="hover:text-pulse-yellow transition-colors">Schedule</a></li>
              <li><a href="#pricing" className="hover:text-pulse-yellow transition-colors">Pricing</a></li>
              <li><a href="#trainers" className="hover:text-pulse-yellow transition-colors">Coaches</a></li>
            </ul>
          </nav>
          
          <div className="text-center md:text-right">
            <p className="text-sm">
              &copy; {currentYear} {APP_NAME}. All Rights Reserved.
            </p>
            <p className="text-xs mt-1 text-gray-600">
              Designed for <span className="text-pulse-red font-semibold">Pulse Fitness Gym</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
