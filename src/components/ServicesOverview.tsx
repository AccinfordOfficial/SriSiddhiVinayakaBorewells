
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import GetQuoteModal from './GetQuoteModal';

const ServicesOverview = () => {
  const services = [
    {
      title: "Domestic Borewell Drilling",
      description: "Reliable water solutions for residential properties with guaranteed water supply.",
      features: ["House water supply", "Garden irrigation", "Swimming pool filling"],
      price: "Starting from ₹35 per feet"
    },
    {
      title: "Agricultural Borewell Drilling",
      description: "Specialized drilling services for farms and agricultural land with high-capacity solutions.",
      features: ["Crop irrigation", "Livestock water supply", "Large capacity drilling"],
      price: "Starting from ₹30 per feet"
    },
    {
      title: "Industrial Borewell Drilling",
      description: "Heavy-duty drilling solutions for industries, factories, and commercial establishments.",
      features: ["High-volume supply", "Industrial grade equipment", "Commercial complexes"],
      price: "Custom pricing available"
    },
    {
      title: "Borewell Cleaning & Maintenance",
      description: "Complete cleaning, flushing, and maintenance services to optimize water flow.",
      features: ["Water quality improvement", "Flow rate enhancement", "Regular maintenance"],
      price: "Starting from ₹5,000"
    },
    {
      title: "Submersible Pump Installation",
      description: "Professional installation of quality submersible pumps with warranty support.",
      features: ["Quality pump brands", "Professional installation", "Warranty support"],
      price: "Starting from ₹8,000"
    },
    {
      title: "Emergency Repair Services",
      description: "24/7 emergency services for urgent borewell repairs and water supply restoration.",
      features: ["Quick response time", "Emergency repairs", "Round-the-clock availability"],
      price: "Call for pricing"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Complete Borewell Solutions</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From drilling to maintenance, we provide end-to-end borewell services with transparent pricing and quality assurance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader>
                <CardTitle className="text-xl text-gray-800 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="w-2 h-2 bg-orange-400 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between mb-4">
                    {/* <span className="text-sm text-gray-600">Starting Price:</span> */}
                    {/* <span className="font-semibold text-blue-600">{service.price}</span> */}
                  </div>
                  <GetQuoteModal>
                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white transform hover:scale-105 transition-all duration-300">
                      Get Quote
                    </Button>
                  </GetQuoteModal>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 transform hover:scale-105 transition-all duration-300">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
