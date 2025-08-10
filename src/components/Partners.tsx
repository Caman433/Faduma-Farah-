import React from 'react';

export default function Partners() {
  const partners = [
    'LOGISTICS',
    'FREIGHTEX',
    'TRAVELGOOD',
    'TRUCKING',
    'FLYMASTER'
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center space-x-8 md:space-x-16 opacity-60">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="text-gray-500 font-bold text-lg md:text-xl mb-4 hover:text-teal-600 transition-colors cursor-pointer"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}