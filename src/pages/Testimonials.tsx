
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Madhapur, Hyderabad",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
      rating: 5,
      text: "Excellent service! They completed our borewell drilling in just 2 days. Water quality is excellent and the team was very professional. I highly recommend Siddi Vinayaka Borewells for anyone looking for reliable water solutions.",
      service: "Domestic Borewell Drilling",
      date: "March 2024"
    },
    {
      name: "Lakshmi Devi",
      location: "Kukatpally, Hyderabad",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786",
      rating: 5,
      text: "Very satisfied with their borewell cleaning service. Our water flow improved significantly after their work. The team was punctual, professional, and completed the job efficiently. Highly recommended!",
      service: "Borewell Cleaning",
      date: "February 2024"
    },
    {
      name: "Venkat Reddy",
      location: "Shamshabad, Hyderabad",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
      rating: 5,
      text: "Professional team with fair pricing. They installed our submersible pump efficiently and provided good after-sales support. The warranty service is excellent and they respond quickly to any issues.",
      service: "Pump Installation",
      date: "January 2024"
    },
    {
      name: "Priya Sharma",
      location: "Gachibowli, Hyderabad",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
      rating: 5,
      text: "Emergency service was outstanding! Our borewell stopped working on a weekend, and they came immediately to fix it. Great customer service and reasonable pricing. Thank you for the quick response!",
      service: "Emergency Repair",
      date: "March 2024"
    },
    {
      name: "Mahesh Babu",
      location: "Secunderabad, Hyderabad",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      rating: 5,
      text: "Fantastic work on our agricultural borewell. The team understood our irrigation needs perfectly and delivered exactly what we needed. Our crop yield has improved significantly since the installation.",
      service: "Agricultural Drilling",
      date: "December 2023"
    },
    {
      name: "Sunita Rao",
      location: "Banjara Hills, Hyderabad",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      rating: 5,
      text: "Excellent quality work and professional approach. The team completed the borewell drilling within the promised timeline and the water quality is excellent. Very happy with their service and would recommend to others.",
      service: "Domestic Borewell Drilling",
      date: "November 2023"
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Customers" },
    { number: "15+", label: "Years Experience" },
    { number: "4.9/5", label: "Average Rating" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-700 py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Customer Testimonials</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied customers have to say about our services
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                      <p className="text-xs text-orange-500">{testimonial.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                  
                  <div className="border-t pt-4">
                    <p className="text-sm text-blue-600 font-medium">{testimonial.service}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Join Our Happy Customers?</h2>
          <p className="text-xl text-blue-100 mb-8">Get your free quote today and experience our exceptional service</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg transform hover:scale-105 transition-all duration-300">
              Get Free Quote
            </button>
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg transform hover:scale-105 transition-all duration-300">
              Call: +91 98765 43210
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Testimonials;
