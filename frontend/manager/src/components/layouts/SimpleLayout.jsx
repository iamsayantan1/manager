import React, { useState } from 'react';

// Using inline SVG icons for responsiveness and simplicity, similar to lucide-react philosophy.

// Icon for the hamburger menu
const MenuIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

// Icon for the close button
const XIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

// Navigation link data
const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const SimpleLay = () => {
  // State to manage the visibility of the mobile menu
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinkClass = "text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out cursor-pointer";
  const mobileLinkClass = "block text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 px-3 py-2 rounded-md text-base font-medium transition duration-150 ease-in-out cursor-pointer";

  return (
    // Navbar container with shadow, fixed position, and smooth transition
    <nav className="bg-white shadow-lg sticky top-0 z-50 transition-shadow duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo/Brand Section */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="text-2xl font-extrabold text-indigo-600 tracking-tight">
              Gemini<span className="text-gray-700 font-medium">App</span>
            </a>
          </div>

          {/* Desktop Navigation Links (Hidden on small screens) */}
          <div className="hidden sm:ml-6 sm:flex sm:space-x-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={navLinkClass}
                onClick={() => setIsOpen(false)} // Close menu if it was somehow open
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button (Hidden on desktop) */}
          <div className="sm:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="p-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 transition duration-150 ease-in-out"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (Conditionally rendered) */}
      <div 
        className={`sm:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100 py-2' : 'max-h-0 opacity-0'
        } bg-white border-t border-gray-100`}
        id="mobile-menu"
        aria-hidden={!isOpen}
      >
        <div className="px-2 pt-2 pb-3 space-y-1">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={mobileLinkClass}
              onClick={toggleMenu} // Close the menu on link click
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-gray-200">
             <a 
              href="#login"
              className="block bg-indigo-600 text-white px-3 py-2 mt-1 rounded-md text-base font-medium hover:bg-indigo-700 transition duration-150 ease-in-out"
              onClick={toggleMenu}
            >
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SimpleLay;