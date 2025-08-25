import React from 'react';
import { Award, Clock, Truck, CheckCircle } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Clock, label: 'Years Experience', value: '45+' },
    { icon: Award, label: 'Jobs Completed', value: '1,000s' },
    { icon: Truck, label: 'On Hand Inventory', value: 'Available' },
    { icon: CheckCircle, label: 'Authentic Reclaimed Materials', value: 'Guaranteed' },
  ];

  return (
    <section id="about-section" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            About <span className="text-orange-600">Reclaimed Stone NJ</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ReclaimedStoneNJ.com is powered by Wicki Stone, one of the largest natural stone suppliers in the NJ/NY metro area. We specialize in reclaimed natural stone—materials with history, character, and authenticity you won't find in new stone. From bluestone sidewalk slabs to centuries-old brownstone, our collection brings timeless beauty and sustainability to landscapes, architecture, and restoration projects.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-600 text-white rounded-full mb-4">
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-1 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Why Choose Reclaimed Stone?</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Unique Character</h4>
                  <p className="text-gray-600">Each piece tells a story with natural weathering and patina that can't be replicated.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Environmental Benefits</h4>
                  <p className="text-gray-600">Reduce waste and carbon footprint by giving new life to existing materials.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Superior Quality</h4>
                  <p className="text-gray-600">Time-tested durability proven by decades or centuries of use.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;