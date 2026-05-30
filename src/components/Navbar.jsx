import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll event listener to update background opacity when scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gymDark/95 border-b border-zinc-900/80 py-4 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="font-heading text-2xl font-extrabold tracking-wider flex items-center">
              <span>ELITE</span>
              <span className="text-gymCrimson ml-1">FITNESS</span>
              <span className="text-gymCrimson font-sans">.</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-white font-medium text-sm tracking-wide uppercase transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div>
              <a
                href="#contact"
                className="bg-gymCrimson hover:bg-gymAccentHover text-white px-5 py-2.5 rounded-lg text-sm font-semibold tracking-wider uppercase transition-colors duration-200 shadow-md shadow-gymCrimson/20"
              >
                Join Now
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="text-gray-300 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden fixed top-[72px] left-0 w-full h-[calc(100vh-72px)] bg-gymDark/98 border-t border-zinc-900 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="px-4 py-8 space-y-6 flex flex-col items-center justify-center h-full">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-white font-heading text-xl font-medium tracking-wide uppercase transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full max-w-xs text-center bg-gymCrimson hover:bg-gymAccentHover text-white px-6 py-3.5 rounded-lg text-base font-semibold tracking-wider uppercase transition-colors duration-200 shadow-md shadow-gymCrimson/25 mt-4"
          >
            Join Now
          </a>
        </div>
      </div>
    </nav>
  );
}
