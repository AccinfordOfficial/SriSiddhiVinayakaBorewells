
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';


const TestimonialsPreview = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Madhapur, Hyderabad",
      rating: 5,
      text: "Excellent service! They completed our borewell drilling in just 2 days. Water quality is excellent and the team was very professional.",
      service: "Domestic Borewell Drilling"
    },
    {
      name: "Lakshmi Devi",
      location: "Kukatpally, Hyderabad",
      rating: 5,
      text: "Very satisfied with their borewell cleaning service. Our water flow improved significantly after their work. Highly recommended!",
      service: "Borewell Cleaning"
    },
    {
      name: "Venkat Reddy",
      location: "Shamshabad, Hyderabad",
      rating: 5,
      text: "Professional team with fair pricing. They installed our submersible pump efficiently and provided good after-sales support.",
      service: "Pump Installation"
    }
  ];

  return (
    <section>

      
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">What Our Customers Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about our services
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <p className="text-sm text-blue-600 mt-1">{testimonial.service}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 bg-blue-50 px-6 py-4 rounded-full">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <div className="text-left">
              <div className="font-semibold text-gray-800">4.9/5 Rating</div>
              <div className="text-sm text-gray-600">Based on 150+ reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    </section>
  );
};

export default TestimonialsPreview;
