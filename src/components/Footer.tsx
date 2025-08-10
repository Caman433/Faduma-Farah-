import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-2xl font-bold">gisco</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Leading logistics and cargo transportation services with over 20 years of experience in the industry.
            </p>
            <div className="flex space-x-4">
              <Facebook size={20} className="text-gray-400 hover:text-teal-400 cursor-pointer transition-colors" />
              <Twitter size={20} className="text-gray-400 hover:text-teal-400 cursor-pointer transition-colors" />
              <Instagram size={20} className="text-gray-400 hover:text-teal-400 cursor-pointer transition-colors" />
              <Linkedin size={20} className="text-gray-400 hover:text-teal-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Xamuulida Badda</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Xamuulka Dhulka</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Train Freight</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Container Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Warehousing</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Our Team</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Projects</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-orange-400" />
                <span className="text-gray-300">(090) 7645559</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-orange-400" />
                <span className="text-gray-300">info@Fadumo.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-orange-400" />
                <span className="text-gray-300">Garowe, Punt 94102</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">© 2024 Faduma farah. All rights reserved. Built with modern web technologies.</p>
        </div>
      </div>
    </footer>
  );
}