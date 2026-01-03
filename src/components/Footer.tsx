
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">SV</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Siddi Vinayaka</h3>
                <p className="text-sm text-blue-400">Borewells</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Your trusted partner for reliable borewell solutions across Telangana. 
              Expert drilling, cleaning, and pump installation services.
            </p>
            <div className="flex items-center space-x-2 text-orange-400">
              <Clock className="w-4 h-4" />
              <span className="text-sm">24/7 Emergency Service Available</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-gray-300 hover:text-orange-400 transition-colors">Domestic Borewell Drilling</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-orange-400 transition-colors">Agricultural Drilling</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-orange-400 transition-colors">Industrial Drilling</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-orange-400 transition-colors">Borewell Cleaning</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-orange-400 transition-colors">Pump Installation</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-orange-400 transition-colors">Emergency Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Service Areas</h4>
            <ul className="space-y-3 text-gray-300">
              <li>Hyderabad</li>
              <li>Secunderabad</li>
              <li>Kukatpally</li>
              <li>Madhapur</li>
              <li>Gachibowli</li>
              <li>Shamshabad</li>
              <li>All Telangana Districts</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-orange-400 mt-1" />
                <div>
                  <p className="text-gray-300">+91 9553199969</p>
                  <p className="text-gray-300">+91 9703691299</p>
                  <p className="text-gray-300">+91 8054789999</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-orange-400 mt-1" />
                <div>
                  <p className="text-gray-300">info@siddivinayakaborewells.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-400 mt-1" />
                <div>
                  <p className="text-gray-300">
                    Hyderabad, Telangana
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Siddi Vinayaka Borewells. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy-policy" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">Terms of Service</Link>
              <Link to="/sitemap" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
