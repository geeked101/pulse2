
import React from 'react';
import { APP_NAME } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  // Placeholder social icons (replace with actual SVGs or an icon library if desired)
  const SocialIcon: React.FC<{ href: string, children: React.ReactNode, label: string }> = ({ href, children, label }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-gray-400 hover:text-pulse-yellow transition-colors">
      {children}
    </a>
  );

  return (
    <footer className="bg-neutral-900 text-gray-400 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-2xl font-bold text-pulse-yellow font-poppins mb-2">{APP_NAME}</h3>
        <p className="mb-6 text-sm">Ignite Your Potential. Feel the Beat of Your Strength.</p>

        <div className="flex justify-center space-x-6 mb-8">
          <SocialIcon href="#" label="Facebook">
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
            </svg>
          </SocialIcon>
          <SocialIcon href="#" label="Instagram">
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M12.315 2.014a.828.828 0 01.55.182A10.046 10.046 0 0122 12.016a.81.81 0 01-.182.55 9.973 9.973 0 01-2.986 3.282 9.973 9.973 0 01-6.517 2.152 9.973 9.973 0 01-6.517-2.152A9.973 9.973 0 012.182 12.566a.81.81 0 01-.182-.55C2 6.477 6.477 2 12 2c.105 0 .209.003.315.014zM8 12a4 4 0 118 0 4 4 0 01-8 0zm1.5-4a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm5 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM4.91 7.572A7.987 7.987 0 004 12.016c0 2.044.768 3.92 2.024 5.362A7.987 7.987 0 0012 19.964a7.987 7.987 0 005.976-2.586C19.232 15.935 20 14.06 20 12.016a7.987 7.987 0 00-.91-3.444 7.987 7.987 0 00-2.586-2.986A7.987 7.987 0 0012 4.004a7.987 7.987 0 00-5.066.982l-.024.014-.014.008a7.987 7.987 0 00-1.986 2.564z" clipRule="evenodd" />
            </svg>
          </SocialIcon>
          <SocialIcon href="#" label="Twitter / X">
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </SocialIcon>
        </div>

        <nav className="mb-6">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <li><a href="#home" className="hover:text-pulse-yellow">Home</a></li>
            <li><a href="#about" className="hover:text-pulse-yellow">About Us</a></li>
            <li><a href="#schedule" className="hover:text-pulse-yellow">Schedule</a></li>
            <li><a href="#pricing" className="hover:text-pulse-yellow">Pricing</a></li>
            <li><a href="#testimonials" className="hover:text-pulse-yellow">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-pulse-yellow">Contact</a></li>
            <li><a href="#" className="hover:text-pulse-yellow">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-pulse-yellow">Terms of Service</a></li>
          </ul>
        </nav>

        <p className="text-sm">
          &copy; {currentYear} {APP_NAME}. All Rights Reserved.
        </p>
        <p className="text-xs mt-1">
          Made by <span className="text-pulse-red">Pluto</span>Out.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
