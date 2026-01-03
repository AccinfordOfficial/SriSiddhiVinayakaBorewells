
import React, { useState } from 'react';
import { Menu, X, Phone, Facebook, Instagram, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import GetQuoteModal from './GetQuoteModal';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Top Bar with Social Media */}
      <div className="bg-blue-900 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <span>📧 info@siddivinayakaborewells.com</span>
              <span>☎️ +91-95531 99969/ +91-97036 91299/ +91-80547 89999</span>
            </div>
            <div className="flex items-center space-x-3">
              <span>Follow Us:</span>
              <a href="https://facebook.com" className="hover:text-orange-400 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" className="hover:text-orange-400 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" className="hover:text-orange-400 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <header className="bg-transparent shadow-md sticky top-0 z-50 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
             
              <div>
                <h1><img src='../images/logo.png' className='w-251'/></h1>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link
                to="/"
                className="text-black px-4 py-2 rounded transition-all duration-300 transform hover:scale-110 hover:border-b-2 hover:border-blue-700"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-black px-4 py-2 rounded transition-all duration-300 transform hover:scale-110 hover:border-b-2 hover:border-blue-700"
              >
                About
              </Link>
              <Link
                to="/services"
                className="text-black px-4 py-2 rounded transition-all duration-300 transform hover:scale-110 hover:border-b-2 hover:border-blue-700"
              >
                Services
              </Link>
              <Link
                to="/gallery"
                className="text-black px-4 py-2 rounded transition-all duration-300 transform hover:scale-110 hover:border-b-2 hover:border-blue-700"
              >
                Gallery
              </Link>
              <Link
                to="/testimonials"
                className="text-black px-4 py-2 rounded transition-all duration-300 transform hover:scale-110 hover:border-b-2 hover:border-blue-700"
              >
                Testimonials
              </Link>
              <Link
                to="/contact"
                className="text-black px-4 py-2 rounded transition-all duration-300 transform hover:scale-110 hover:border-b-2 hover:border-blue-700"
              >
                Contact
              </Link>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Call Now</p>
                <p className="text-lg font-semibold text-blue-600">+91 95531 99969</p>
              </div>
              <GetQuoteModal>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white transform hover:scale-105 transition-all duration-300">
                  <Phone className="w-4 h-4 mr-2" />
                  Get Quote
                </Button>
              </GetQuoteModal>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
           {isMenuOpen && (
              <nav className="md:hidden mt-4 pb-4 border-t bg-white/80 backdrop-blur-md rounded-lg shadow-lg">
                <div className="flex flex-col space-y-4 pt-4">
                  <Link
                    to="/"
                    className="text-white bg-blue-700 px-4 py-2 rounded transition-all duration-300 transform hover:scale-105 hover:bg-blue-800"
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    className="text-white bg-blue-700 px-4 py-2 rounded transition-all duration-300 transform hover:scale-105 hover:bg-blue-800"
                  >
                    About
                  </Link>
                  <Link
                    to="/services"
                    className="text-white bg-blue-700 px-4 py-2 rounded transition-all duration-300 transform hover:scale-105 hover:bg-blue-800"
                  >
                    Services
                  </Link>
                  <Link
                    to="/gallery"
                    className="text-white bg-blue-700 px-4 py-2 rounded transition-all duration-300 transform hover:scale-105 hover:bg-blue-800"
                  >
                    Gallery
                  </Link>
                  <Link
                    to="/testimonials"
                    className="text-white bg-blue-700 px-4 py-2 rounded transition-all duration-300 transform hover:scale-105 hover:bg-blue-800"
                  >
                    Testimonials
                  </Link>
                  <Link
                    to="/contact"
                    className="text-white bg-blue-700 px-4 py-2 rounded transition-all duration-300 transform hover:scale-105 hover:bg-blue-800"
                  >
                    Contact
                  </Link>
                  <GetQuoteModal>
                    <Button className="bg-orange-500 hover:bg-orange-600 text-white w-full">
                      <Phone className="w-4 h-4 mr-2" />
                      Get Quote
                    </Button>
                  </GetQuoteModal>
                </div>
              </nav>
            )}
        </div>
      </header>
    </>
  );
};

export default Header;
