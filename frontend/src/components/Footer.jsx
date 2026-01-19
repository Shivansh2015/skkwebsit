import React from 'react';
import { Music, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="https://customer-assets.emergentagent.com/job_kala-kendra/artifacts/ljheqxt4_WhatsApp%20Image%202026-01-19%20at%201.44.32%20PM.jpeg"
                alt="Sadhbhava Kala Kendra"
                className="h-10 w-10 object-contain"
              />
              <div>
                <h3 className="text-white font-bold text-lg">Sadhbhava Kala Kendra</h3>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Where Tradition Meets Expression. A space for learning, practicing, and celebrating Indian classical and contemporary arts.
            </p>
            <div className="flex items-center space-x-2 text-orange-500">
              <Music className="w-5 h-5" />
              <span className="text-sm">Nurturing Art, Music & Culture</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-200"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('courses')}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-200"
                >
                  Our Courses
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faculty')}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-200"
                >
                  Faculty
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('gallery')}
                  className="text-gray-400 hover:text-orange-500 transition-colors duration-200"
                >
                  Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Our Programs</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">Bhava Geeta (Vocal Music)</li>
              <li className="text-gray-400">Piano</li>
              <li className="text-gray-400">Beginners to Advanced</li>
              <li className="text-gray-400">Online & Offline Classes</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                <span className="text-gray-400 text-sm">Location details to be added</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                <span className="text-gray-400 text-sm">+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                <span className="text-gray-400 text-sm">info@sadhbhavakalakendra.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Sadhbhava Kala Kendra. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Made with <span className="text-orange-500">♥</span> for the love of arts
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};