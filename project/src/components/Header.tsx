import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Facebook, Instagram, Youtube } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      {/* Top Contact Bar */}
      <div className="bg-orange-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <a href="mailto:info@reclaimedstonenj.com" className="flex items-center space-x-1 hover:text-orange-200 transition-colors">
              <Mail className="w-4 h-4" />
              <span>info@reclaimedstonenj.com</span>
            </a>
          </div>
          <div className="flex items-center space-x-3">
            <a href="https://www.facebook.com/wickistone/" target="_blank" rel="noopener noreferrer" className="hover:text-orange-200 transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/wickistone/?hl=en" target="_blank" rel="noopener noreferrer" className="hover:text-orange-200 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://www.youtube.com/user/wickistone" target="_blank" rel="noopener noreferrer" className="hover:text-orange-200 transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-800">
              <span className="text-orange-600">RECLAIMED</span> STONE NJ, NY, PA, & CT
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="/" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Home</a>
            <a href="/products" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Products</a>
            <a href="/#gallery-section" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Gallery</a>
            <a href="/news" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">News</a>
            <a href="/#about-section" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">About Us</a>
            <a href="/#contact-section" className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium">Contact Us</a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 py-4 border-t border-gray-200 bg-white">
            <div className="flex flex-col space-y-4">
              <a href="/" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Home</a>
              <a href="/products" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Products</a>
              <a href="/#gallery-section" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Gallery</a>
              <a href="/news" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">News</a>
              <a href="/#about-section" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">About Us</a>
              <a href="/#contact-section" className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium text-center">Contact Us</a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;