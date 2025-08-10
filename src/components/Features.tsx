import React from 'react';
import { Shield, Truck, Anchor, Settings } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Intermodal Shipping",
      color: "text-green-600"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Prepare Product Shipping",
      color: "text-blue-600"
    },
    {
      icon: <Anchor className="w-6 h-6" />,
      title: "Hot Shot Trucking",
      color: "text-orange-600"
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Container Freight",
      color: "text-purple-600"
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Intermodal Shipping",
      color: "text-red-600"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Partial Shipping",
      color: "text-teal-600"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="mb-6">
              <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-medium">
                ABOUT LOGISTICS
              </span>
            </div>
            
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              We'll keep your items damage-free
            </h2>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              Logisco Air Freight service deliver to knowledge opportunity to optimize every mile on every lane. Get full-service. Trucklload services provide various options to manage costs by combining technology Intelligence.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`${feature.color}`}>
                    {feature.icon}
                  </div>
                  <span className="text-gray-700 text-sm">{feature.title}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-6">
              <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-md transition-colors">
                Contact Us
              </button>
              <div>
                <div className="text-sm text-gray-600">Have Questions?</div>
                <div className="font-semibold text-gray-800">Call 0907645559</div>
              </div>
            </div>
          </div>

          {/* Right Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.pexels.com/photos/1647962/pexels-photo-1647962.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Construction worker"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="bg-orange-500 text-white p-6 rounded-lg text-center">
                  <div className="text-3xl font-bold">20</div>
                  <div className="text-sm">Years of Experience</div>
                </div>
              </div>
              <div className="pt-8">
                <img 
                  src="https://images.pexels.com/photos/1001914/pexels-photo-1001914.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Shipping containers"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-20 bg-gradient-to-b from-orange-400 to-orange-600 rounded-full"></div>
            <div className="absolute top-12 -right-8 w-6 h-16 bg-gradient-to-b from-teal-400 to-teal-600 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}