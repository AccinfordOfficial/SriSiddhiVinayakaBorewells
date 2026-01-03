
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollToTop from '../components/ScrollToTop';
import GetQuoteModal from '../components/GetQuoteModal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Services = () => {
  const services = [
    {
      title: "Domestic Borewell Drilling",
      description: "Reliable water solutions for residential properties with guaranteed water supply for your home needs.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      features: ["House water supply", "Garden irrigation", "Swimming pool filling", "Backup water systems"],
      price: "Starting from ₹35 per feet",
      details: "Perfect for residential properties, our domestic borewell drilling service ensures consistent water supply for all household needs."
    },
    {
      title: "Agricultural Borewell Drilling",
      description: "Specialized drilling services for farms and agricultural land with high-capacity solutions.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      features: ["Crop irrigation", "Livestock water supply", "Large capacity drilling", "Drip irrigation setup"],
      price: "Starting from ₹30 per feet",
      details: "Enhance your agricultural productivity with our specialized farming borewell solutions designed for maximum yield."
    },
    {
      title: "Industrial Borewell Drilling",
      description: "Heavy-duty drilling solutions for industries, factories, and commercial establishments.",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
      features: ["High-volume supply", "Industrial grade equipment", "Commercial complexes", "Factory water needs"],
      price: "Custom pricing available",
      details: "Meet your industrial water requirements with our robust drilling solutions designed for heavy-duty applications."
    },
    {
      title: "Borewell Cleaning & Maintenance",
      description: "Complete cleaning, flushing, and maintenance services to optimize water flow and quality.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158",
      features: ["Water quality improvement", "Flow rate enhancement", "Regular maintenance", "Debris removal"],
      price: "Starting from ₹5,000",
      details: "Restore your borewell's efficiency with our comprehensive cleaning and maintenance services."
    },
    {
      title: "Submersible Pump Installation",
      description: "Professional installation of quality submersible pumps with warranty support and maintenance.",
      image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9",
      features: ["Quality pump brands", "Professional installation", "Warranty support", "Regular servicing"],
      price: "Starting from ₹8,000",
      details: "Get reliable water pumping solutions with our expert pump installation and maintenance services."
    },
    {
      title: "Emergency Repair Services",
      description: "24/7 emergency services for urgent borewell repairs and water supply restoration.",
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
      features: ["Quick response time", "Emergency repairs", "Round-the-clock availability", "Same-day service"],
      price: "Call for pricing",
      details: "When water emergencies strike, our rapid response team is ready to restore your water supply quickly."
    }
  ];

  const areaServices = [
    {
      title: "Borewell Cleaning Services in Jubilee Hills, Hyderabad, Banjara Hills",
      content: "We are the specialized borewell drilling contractors in Hyderabad and provide glorious borewell drilling services. Our borewell drilling services are most popular by many purchasers to cater their needs of commercial, agricultural and municipal services. We have tendency to work at all types of soils and drill borewells at any type of land. Due to the scarcity of water sources these borewells have become very necessary in both commercial and residential regions. Siddi Vinayaka Borewells is a very well known firm for borewell drillers in Hyderabad providing strictly drilling services and undertaking several operations to setup borewells. Our main interest is to be recognized as leading borewell contractors in and out of the Twin cities.",
      image: "../../images/01.png"
    },
    {
      title: "Top Borewell Drilling Services in Jubilee Hills, Banjara Hills",
      content: "A borewell should be flushed sporadically for the most effective yield and safety of the borewell, as a result of spring water might amendment any time. We have nice experience in flushing and cleaning borewell through high pressure air compressor, which takes raw water, dust, or wastes and decayed particles if any are present. If we discover any decayed particles or animal, we have a tendency to use calcium carbonate therein borewell to kill germs and microorganisms. Our company is recognized as a top borewell drilling services in Panjagutta, Hyderabad. Siddi Vinayaka borewell cleaning services offers its services at very reasonable prices round the clock to meet complete customer convenience.",
      image: "../../images/02.png"
    },
    {
      title: "Best Borewell Contractors in Jubilee Hills, Hyderabad, Banjara Hills, Madhapur, Punjagutta",
      content: "Established in the year 2012, Siddi Vinayaka Borewells in Panjagutta, Hyderabad is a well-known establishment acts as a one-stop destination servicing customers both local and from other parts of Hyderabad. Over the course of its journey, this business has established a firm foothold in its industry. We belief that customer satisfaction is as important as their products and services have helped this establishment garner a vast base of customers, which continues to grow by the day. Drilling in and around Hyderabad is a challenge and we are proud to say that we have the best experience and expertise in drilling dip borewells in the said terrain.",
      image: "../../images/09.png"
    },
    {
      title: "Borewell Drillers in Jubilee Hills, Hyderabad, Banjara Hills, Madhapur, Punjagutta",
      content: "There are many shoppers around Hyderabad who prefer only Siddi Vinayaka Borewells for any reasonable installation of pumps, as we provide services believing in complete shoppers satisfaction. We are maintaining top borewell drilling services in Hyderabad, Panjagutta. Our organization is widely known for borewell drilling services at our area, who undertakes special types of boreworks in all types of soils. We are best borewell drillers in Hyderabad and its surrounding also. All these pumps are installed for agriculture, hotels, apartments, function halls and for many other work purposes. We are the top borewell drilling contractors in Hyderabad for our valued services and good will in this field.",
      image: "../../images/07.png"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section with Video Background */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
       <img src='../../images/05-1.png' className='absolute inset-0 w-full h-full object-cover z-0'/>
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="container mx-auto px-4 relative z-20">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6 animate-fade-in">Our Services</h1>
            <p className="text-xl max-w-3xl mx-auto animate-fade-in">
              Complete borewell solutions from drilling to maintenance with transparent pricing and quality assurance
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-blue-900/50 group-hover:bg-blue-900/30 transition-all duration-300"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-gray-800 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <p className="text-sm text-gray-500 mb-4">{service.details}</p>
                  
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
                      <span className="text-sm text-gray-600">Starting Price:</span>
                      <span className="font-semibold text-blue-600">{service.price}</span>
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
        </div>
      </section>

      {/* Area Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Area-Specific Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized borewell services across prime locations in Hyderabad
            </p>
          </div>

          <div className="space-y-12">
            {areaServices.map((service, index) => (
              <div key={index} className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-64 lg:h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="lg:w-1/2 space-y-4">
                  <h3 className="text-2xl font-bold text-gray-800">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.content}</p>
                  <GetQuoteModal>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white transform hover:scale-105 transition-all duration-300">
                      Get Quote for This Area
                    </Button>
                  </GetQuoteModal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
};

export default Services;
