
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const ServiceHighlights = () => {
  const services = [
    {
      title: "Borewell Drilling",
      description: "Professional drilling services for domestic, agricultural, and industrial needs with modern equipment.",
      icon: "🔧",
      image: "../../images/01.png",
      features: ["Up to 1000 feet depth", "Quality assurance", "Competitive pricing"]
    },
    {
      title: "Borewell Cleaning",
      description: "Complete cleaning and flushing services to restore water flow and improve quality.",
      icon: "💧",
      image: "../../images/04.jpeg",
      features: ["Advanced cleaning", "Water quality testing", "Quick turnaround"]
    },
    {
      title: "Pump Installation",
      description: "Expert installation and maintenance of submersible pumps with warranty support.",
      icon: "⚡",
      image: "../../images/08.png",
      features: ["Quality pumps", "Professional installation", "Maintenance support"]
    },
    {
      title: "Emergency Services",
      description: "24/7 emergency support for urgent borewell repairs and water supply issues.",
      icon: "🚨",
      image: "../../images/09.png",
      features: ["24/7 availability", "Quick response", "Emergency repairs"]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Key Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive borewell solutions with cutting-edge technology and experienced professionals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-blue-900/50 group-hover:bg-blue-900/30 transition-all duration-300"></div>
                <div className="absolute top-4 left-4">
                  <div className="text-4xl bg-white rounded-full p-3">{service.icon}</div>
                </div>
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-blue-600 flex items-center justify-center">
                      <span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceHighlights;
