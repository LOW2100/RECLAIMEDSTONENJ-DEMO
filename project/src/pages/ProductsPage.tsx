import React from 'react';
import { ArrowRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AccessibilityWidget from '../components/AccessibilityWidget';

const ProductsPage = () => {
  const products = [
    {
      id: 1,
      name: 'Reclaimed Bluestone Sidewalk Slabs',
      description: 'Reclaimed Bluestone Sidewalk Slabs were originally quarried in the 19th and early 20th centuries and used across the country to create beautiful walkways. Typical sizes are 2\' x 4\' and 2"–4" thick, though a wide range of sizes and thicknesses are available.',
      image: '/.bolt/ASSETS/RECLAIMED BLUESTONE SIDEWALK SLABS.jpg'
    },
    {
      id: 2,
      name: 'Reclaimed Bluestone Curbing',
      description: 'Quarried at the same time as Bluestone Sidewalk Slabs, these stones were used as borders for walkways and roads due to their inherent strength. They are typically 14"–18" wide, various lengths, and 3"–6" thick.',
      image: '/.bolt/ASSETS/RECLAIMED BLUESTONE CURBING.jpg'
    },
    {
      id: 3,
      name: 'Reclaimed Cobblestones',
      description: 'Originally from a rail yard in Jersey City, our current inventory of Reclaimed Cobblestones is at least 150 years old. Typical depth is 6", with a variety of size ranges available.',
      image: '/.bolt/ASSETS/RECLAIMED COBBLES.jpg'
    },
    {
      id: 4,
      name: 'Reclaimed Brownstone',
      description: 'Brownstone was originally quarried in Connecticut and New Jersey during the 19th century. We source Brownstone from demolition projects and reshape it at our facility for use in walls and as building stone.',
      image: '/.bolt/ASSETS/BROWNSTONE.jpg'
    },
    {
      id: 5,
      name: 'Reclaimed Bluestone Wallstone',
      description: 'From a historic estate in East Jersey, our reclaimed Bluestone Wallstone was quarried in the 19th century and is distinguished by its rich patina, hand-chisel marks, and character.',
      image: '/.bolt/ASSETS/RECLAIMEDWALL.jpg'
    },
    {
      id: 6,
      name: 'Reclaimed Granite Planking',
      description: 'Quarried over 100 years ago, Reclaimed Granite Planking is known for its beautiful color, visible chisel marks, and the elegant look it brings to any project.',
      image: '/.bolt/ASSETS/RECLAIMED GRANITE PLANKING.jpg'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Skip to content link for keyboard navigation */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="pt-32">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-orange-500">Products</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover our collection of authentic reclaimed stone materials, each piece carrying decades or centuries of history and character.
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <div className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Need Something Specific?
                </h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Our inventory is constantly changing as we source new reclaimed materials. 
                  Contact us to discuss your specific project needs and availability.
                </p>
                <a href="/#contact-section" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 inline-flex items-center space-x-2">
                  <span>Contact Us Today</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <AccessibilityWidget />
    </div>
  );
};

export default ProductsPage;