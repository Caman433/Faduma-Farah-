import React from 'react';
import { TrendingUp, Package, Globe, Truck } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: <TrendingUp className="w-8 h-8 text-orange-400" />,
      number: "50k",
      label: "Successful Transportation"
    },
    {
      icon: <Package className="w-8 h-8 text-orange-400" />,
      number: "256",
      label: "Load Freight Transportation"
    },
    {
      icon: <Globe className="w-8 h-8 text-orange-400" />,
      number: "25+",
      label: "Countries of Operation"
    },
    {
      icon: <Truck className="w-8 h-8 text-orange-400" />,
      number: "125",
      label: "Train Freight Transportation"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-teal-700 to-teal-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center text-white">
              <div className="flex justify-center mb-4">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold mb-2">{stat.number}</div>
              <div className="text-gray-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}