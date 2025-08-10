import React from 'react';
import { Phone, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Header() {
  return (
    <header className="relative">
      {/* Top Bar */}
      <div className="bg-gray-100 py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6 text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock size={14} />
              <span>Mon - Fri 8am - 6pm · Closed on Weekends</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-gray-600">
              <MapPin size={14} />
              <span>Locations Near you · MEEREYSANE ROAD 6</span>
            </div>
            <div className="flex space-x-2">
              <Facebook size={16} className="text-teal-600 hover:text-teal-700 cursor-pointer" />
              <Twitter size={16} className="text-teal-600 hover:text-teal-700 cursor-pointer" />
              <Instagram size={16} className="text-teal-600 hover:text-teal-700 cursor-pointer" />
              <Linkedin size={16} className="text-teal-600 hover:text-teal-700 cursor-pointer" />
            </div>
            <span className="text-xs bg-teal-600 text-white px-2 py-1 rounded">REACH US</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-2xl font-bold text-gray-800">gisco</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-orange-500 font-medium hover:text-orange-600 transition-colors">Home</a>
              <a href="#" className="text-gray-700 hover:text-teal-600 transition-colors">Services</a>
              <a href="#" className="text-gray-700 hover:text-teal-600 transition-colors">Project</a>
              <a href="#" className="text-gray-700 hover:text-teal-600 transition-colors">Team</a>
              <a href="#" className="text-gray-700 hover:text-teal-600 transition-colors">Blog</a>
              <a href="#" className="text-gray-700 hover:text-teal-600 transition-colors">Contact</a>
            </nav>

            {/* Contact Info */}
            <div className="flex items-center space-x-6">
              <div className="hidden lg:flex items-center space-x-2">
                <Phone size={16} className="text-teal-600" />
                <div>
                  <div className="text-sm text-gray-600">Call Us Anytime</div>
                  <div className="font-semibold text-gray-800">(90) 7645559</div>
                </div>
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-medium transition-colors">
                REQUEST A QUOTE
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}