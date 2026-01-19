import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <img
              src="https://customer-assets.emergentagent.com/job_kala-kendra/artifacts/ljheqxt4_WhatsApp%20Image%202026-01-19%20at%201.44.32%20PM.jpeg"
              alt="Sadhbhava Kala Kendra"
              className="h-12 w-12 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-orange-600">Sadhbhava Kala Kendra</h1>
              <p className="text-xs text-gray-600">Where Tradition Meets Expression</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('courses')}
              className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium"
            >
              Courses
            </button>
            <button
              onClick={() => scrollToSection('faculty')}
              className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium"
            >
              Faculty
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium"
            >
              Gallery
            </button>
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-orange-600 hover:bg-orange-700 text-white transition-colors duration-200"
            >
              Contact Us
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pb-4 animate-in slide-in-from-top">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium text-left"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('courses')}
                className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium text-left"
              >
                Courses
              </button>
              <button
                onClick={() => scrollToSection('faculty')}
                className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium text-left"
              >
                Faculty
              </button>
              <button
                onClick={() => scrollToSection('gallery')}
                className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium text-left"
              >
                Gallery
              </button>
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-orange-600 hover:bg-orange-700 text-white w-full"
              >
                Contact Us
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};