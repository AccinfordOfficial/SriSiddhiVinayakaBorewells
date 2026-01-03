
import React from 'react';
import { Button } from '@/components/ui/button';
import { Award, Users, MapPin, Clock } from 'lucide-react';

const AboutPreview = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Why Choose Siddi Vinayaka Borewells?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              With over 25+ years of experience in the borewell drilling industry, we have established ourselves 
              as Hyderabad's most trusted name for reliable water solutions. Our commitment to quality, 
              advanced equipment, and customer satisfaction sets us apart.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-start space-x-3">
                <Award className="w-8 h-8 text-orange-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">Certified Experts</h4>
                  <p className="text-sm text-gray-600">Licensed professionals with proven expertise</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Users className="w-8 h-8 text-orange-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">Experienced Team</h4>
                  <p className="text-sm text-gray-600">Skilled technicians with 25+ years experience</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-8 h-8 text-orange-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">Wide Coverage</h4>
                  <p className="text-sm text-gray-600">Serving all districts across Telangana</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-8 h-8 text-orange-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">24/7 Support</h4>
                  <p className="text-sm text-gray-600">Round-the-clock emergency services</p>
                </div>
              </div>
            </div>

            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Learn More About Us
            </Button>
          </div>

         <div className="relative">
            <div
              className="bg-gradient-to-br from-blue-100 to-blue-800 rounded-2xl p-8 text-white overflow-hidden"
              style={{
                backgroundImage: "url('../../images/10.jpeg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <div className="absolute inset-0 bg-blue-100/5 rounded-2xl pointer-events-none"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
                <p className="text-blue-100 mb-6">
                  To provide reliable, efficient, and cost-effective borewell solutions that ensure 
                  sustainable water access for homes, farms, and industries across Telangana.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-400">500+</div>
                    <div className="text-sm text-blue-200">Projects Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-400">15+</div>
                    <div className="text-sm text-blue-200">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-400">100%</div>
                    <div className="text-sm text-blue-200">Satisfaction Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-400">24/7</div>
                    <div className="text-sm text-blue-200">Service Available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
