
import React from 'react';
import { Button } from '@/components/ui/button';
import { Phone, Star, Clock, MapPin } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const HeroSlider = () => {
  const slides = [
    {
      title: "Professional Borewell Drilling Services",
      subtitle: "in Hyderabad",
      description: "Expert borewell contractors with 15+ years of experience. We provide reliable drilling, cleaning, and pump installation services across Telangana.",
      video: "../../images/01.png",
      gradient: "from-blue-900 via-blue-800 to-blue-700"
    },
    {
      title: "24/7 Emergency Water Solutions",
      subtitle: "Quick Response Team",
      description: "Round-the-clock emergency services for urgent borewell repairs and water supply restoration. Our team is always ready to help.",
      video: "../../images/02.png",
      gradient: "from-green-900 via-green-800 to-green-700"
    },
    {
      title: "Advanced Drilling Technology",
      subtitle: "Modern Equipment",
      description: "State-of-the-art drilling equipment ensuring precise and efficient borewell installation for residential and commercial needs.",
      video: "../../images/03.jpeg",
      gradient: "from-purple-900 via-purple-800 to-purple-700"
    }
  ];

  return (
    <section className="min-h-screen flex items-center">
      <Carousel 
        opts={{ align: "start", loop: true }}
        className="w-full h-screen"
      >
        <CarouselContent className="-ml-0">
          {slides.map((slide, index) => (
            <CarouselItem key={index} className="pl-0">
              <div className={`relative bg-gradient-to-br ${slide.gradient} min-h-screen flex items-center overflow-hidden`}>
              <img src={slide.video} className="absolute inset-0 w-full h-100 z-0"/>
                
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                
                <div className="container mx-auto px-4 relative z-20">
                  <div className="max-w-4xl">
                    <div className="text-white animate-fade-in">
                      <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                        {slide.title.split(' ').slice(0, -1).join(' ')}
                        <span className="block text-orange-400">{slide.subtitle}</span>
                      </h1>
                      <p className="text-xl mb-8 text-blue-100 max-w-2xl">
                        {slide.description}
                      </p>
                      
                      <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 transform hover:scale-105 transition-all duration-300">
                          <Phone className="w-5 h-5 mr-2" />
                          Call Now: +91 9553199969
                        </Button>
                        <Button size="lg" variant="outline" className="border-white text-black hover:bg-white hover:text-blue-800 px-8 py-3 transform hover:scale-105 transition-all duration-300">
                          Get Free Quote
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="flex items-center space-x-3 animate-fade-in delay-200">
                          <Star className="w-8 h-8 text-orange-400" />
                          <div>
                            <p className="font-semibold">25+ Years</p>
                            <p className="text-sm text-blue-200">Experience</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 animate-fade-in delay-300">
                          <Clock className="w-8 h-8 text-orange-400" />
                          <div>
                            <p className="font-semibold">24/7 Service</p>
                            <p className="text-sm text-blue-200">Available</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 animate-fade-in delay-500">
                          <MapPin className="w-8 h-8 text-orange-400" />
                          <div>
                            <p className="font-semibold">All Telangana</p>
                            <p className="text-sm text-blue-200">Coverage</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>
    </section>
  );
};

export default HeroSlider;
