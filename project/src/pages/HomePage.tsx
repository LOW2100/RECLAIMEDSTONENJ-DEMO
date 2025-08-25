import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import AccessibilityWidget from '../components/AccessibilityWidget';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Skip to content link for keyboard navigation */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <AccessibilityWidget />
    </div>
  );
};

export default HomePage;