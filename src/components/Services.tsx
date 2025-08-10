import React from 'react';
import { Ship, Truck, Train, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Ship className="w-12 h-12 text-white" />,
      category: "SERVICE ONE",
      title: "Isku socodka Badda ",
      description: "Logisco air freight service deliver to knowledge opportunity optimize. Knowledge opportunity optimize.",
      image: "https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=400",
      bgColor: "bg-teal-600"
    },
    {
      icon: <Truck className="w-12 h-12 text-white" />,
      category: "SERVICE TWO", 
      title: "isku socodka Dhulka ",
      description: "Logisco air freight service deliver to knowledge opportunity optimize. Knowledge opportunity optimize.",
      image: "https://images.pexels.com/photos/1095814/pexels-photo-1095814.jpeg?auto=compress&cs=tinysrgb&w=400",
      bgColor: "bg-orange-500"
    },
    {
      icon: <Train className="w-12 h-12 text-white" />,
      category: "SERVICE THREE",
      title: "Isku socodka Dalabadka yaryar", 
      description: "Logisco air freight service deliver to knowledge opportunity optimize. Knowledge opportunity optimize.",
      image: "https://images.pexels.com/photos/1001914/pexels-photo-1001914.jpeg?auto=compress&cs=tinysrgb&w=400",
      bgColor: "bg-blue-600"
    }
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-medium mb-4 inline-block">
            OUR SERVICES
          </span>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Wide Variety of Logistics Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Logisco Air Freight service deliver to knowledge opportunity optimize every mile on every lane. Get full-service.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              <div className="relative">
                <img 
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover"
                />
                <div className={`absolute top-4 right-4 ${service.bgColor} p-3 rounded-full`}>
                  {service.icon}
                </div>
              </div>
              
              <div className="p-6">
                <div className="text-orange-500 text-sm font-medium mb-2">
                  {service.category}
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <button className="flex items-center space-x-2 text-orange-500 hover:text-orange-600 font-medium transition-colors group-hover:translate-x-2">
                  <span>Read More</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 space-y-2">
        <div className="w-4 h-4 bg-orange-400 rounded-full"></div>
        <div className="w-4 h-4 bg-teal-400 rounded-full"></div>
        <div className="w-4 h-4 bg-orange-400 rounded-full"></div>
      </div>
    </section>
  );
}