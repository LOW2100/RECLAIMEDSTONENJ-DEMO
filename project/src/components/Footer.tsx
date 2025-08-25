import React from 'react';
import { Facebook, Instagram, Mail, MapPin, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-orange-500">RECLAIMED</span> STONE NJ
            </h3>
            <p className="text-gray-300 mb-6 max-w-md">
              Powered by Wicki Stone we are the premier supplier for authentic reclaimed materials for NJ, NY, CT, PA, & Nationwide. Quality, Character, & Sustainability in every piece.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/wickistone/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/wickistone/?hl=en" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/user/wickistone" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center hover:bg-orange-700 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-orange-500 transition-colors">Home</a></li>
              <li><a href="/#about-section" className="text-gray-300 hover:text-orange-500 transition-colors">About Us</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-orange-500 transition-colors">Products</a></li>
              <li><a href="/#contact-section" className="text-gray-300 hover:text-orange-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="text-gray-300">17 Cemetery Road Great Meadows, NJ 07838</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="text-gray-300">info@reclaimedstonenj.com</span>
              </div>
            </div>
            
            <div className="mt-6">
              <a 
                href="https://wickistone.com/contact-us/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-300"
              >
                Contact Wicki Stone
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-12 text-center">
          <p className="text-gray-400">
            © 2025 Reclaimed Stone NJ. All rights reserved. | Built with sustainable practices in mind.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;