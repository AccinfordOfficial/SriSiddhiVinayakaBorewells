
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollToTop from '../components/ScrollToTop';
import { Link } from 'react-router-dom';

const Sitemap = () => {
  const sitePages = [
    {
      category: "Main Pages",
      pages: [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Gallery", path: "/gallery" },
        { name: "Testimonials", path: "/testimonials" },
        { name: "Contact Us", path: "/contact" },
      ]
    },
    {
      category: "Legal Pages",
      pages: [
        { name: "Privacy Policy", path: "/privacy-policy" },
        { name: "Terms of Service", path: "/terms-of-service" },
        { name: "Sitemap", path: "/sitemap" },
      ]
    },
    {
      category: "Services",
      pages: [
        { name: "Domestic Borewell Drilling", path: "/services#domestic" },
        { name: "Agricultural Borewell Drilling", path: "/services#agricultural" },
        { name: "Industrial Borewell Drilling", path: "/services#industrial" },
        { name: "Borewell Cleaning & Maintenance", path: "/services#cleaning" },
        { name: "Submersible Pump Installation", path: "/services#pump-installation" },
        { name: "Emergency Repair Services", path: "/services#emergency" },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-700 py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Sitemap</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Navigate through all pages and sections of our website
            </p>
          </div>
        </div>
      </section>

      {/* Sitemap Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sitePages.map((section, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">{section.category}</h2>
                <ul className="space-y-3">
                  {section.pages.map((page, pageIndex) => (
                    <li key={pageIndex}>
                      <Link 
                        to={page.path}
                        className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-300"
                      >
                        {page.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Contact</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Phone Numbers</h3>
                <p className="text-gray-600">+91 9553199969</p>
                <p className="text-gray-600">+91 9703691299</p>
                <p className="text-gray-600">+91 8054789999</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Email</h3>
                <p className="text-gray-600">info@siddivinayakaborewells.com</p>
                <h3 className="font-semibold text-gray-700 mb-2 mt-4">Location</h3>
                <p className="text-gray-600">Hyderabad, Telangana</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
};

export default Sitemap;
