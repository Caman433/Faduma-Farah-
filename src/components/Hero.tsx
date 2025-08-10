import React from 'react';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-teal-700 via-teal-600 to-blue-600 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt="Shipping containers"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Truck Image */}
      <div className="absolute bottom-0 left-0 w-1/3 max-w-md">
        <img 
          src="https://images.pexels.com/photos/1212600/pexels-photo-1212600.jpeg?auto=compress&cs=tinysrgb&w=800"
          alt="Delivery truck"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl ml-auto text-white">
          <div className="mb-6">
            <span className="text-orange-400 font-medium">Logistics Transportation Inc</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Heyy Fadumo Farah Logisco Cargo Transport Services
          </h1>
          
          <p className="text-xl mb-8 text-gray-100 leading-relaxed">
            Take your business to the next level with Logisco new business management tools. Logisco will open a new horizon for us.
          </p>
          
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-md font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
            Contact Logistics →
          </button>
        </div>
      </div>

      {/* Decorative Circle */}
      <div className="absolute top-32 left-10 w-32 h-32 rounded-full border-4 border-orange-400 opacity-50"></div>
    </section>
  );
}