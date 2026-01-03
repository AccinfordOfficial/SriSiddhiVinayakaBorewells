
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollToTop from '../components/ScrollToTop';
import { Award, Users, MapPin, Clock, Target, Eye, Calendar, Trophy, Star, Building } from 'lucide-react';

const About = () => {
  const journeyMilestones = [
    {
      year: '2008',
      title: 'Company Founded',
      description: 'Started as a small family business with a vision to provide reliable water solutions',
      icon: Building,
    },
    {
      year: '2012',
      title: 'First 100 Projects',
      description: 'Successfully completed 100+ borewell drilling projects across Telangana',
      icon: Trophy,
    },
    {
      year: '2016',
      title: 'Advanced Equipment',
      description: 'Invested in modern drilling equipment and expanded our service capabilities',
      icon: Star,
    },
    {
      year: '2020',
      title: '500+ Happy Customers',
      description: 'Reached milestone of 500+ satisfied customers and expanded to industrial sector',
      icon: Award,
    },
    {
      year: '2024',
      title: 'Industry Leader',
      description: 'Established as one of the most trusted borewell service providers in South India',
      icon: Calendar,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-700 py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">About Siddi Vinayaka Borewells</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Your trusted partner for reliable borewell solutions across Telangana with 15+ years of expertise
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded with a vision to provide reliable water solutions, Siddi Vinayaka Borewells has been serving 
                the Telangana region for over 25+ years. What started as a small family business has grown into one of 
                the most trusted names in the borewell industry.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our commitment to quality, customer satisfaction, and innovative drilling techniques has earned us 
                the trust of thousands of satisfied customers across residential, agricultural, and industrial sectors.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="../../images/01.png" 
                alt="Our drilling equipment"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Our Journey Timeline</h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-600 hidden md:block"></div>
            
            <div className="space-y-12">
              {journeyMilestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Content */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
                      <div className={`flex items-center ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'} mb-4`}>
                        <milestone.icon className="w-8 h-8 text-orange-500 mr-3" />
                        <h3 className="text-2xl font-bold text-blue-600">{milestone.year}</h3>
                      </div>
                      <h4 className="text-xl font-semibold text-gray-800 mb-2">{milestone.title}</h4>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="hidden md:block w-2/12 flex justify-center">
                    <div className="w-4 h-4 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  
                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <Target className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To provide reliable, efficient, and cost-effective borewell solutions that ensure 
                sustainable water access for homes, farms, and industries across Telangana while 
                maintaining the highest standards of quality and customer service.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <Eye className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To become the leading borewell service provider in South India, known for innovation, 
                reliability, and environmental responsibility, while contributing to water security 
                and sustainable development in rural and urban communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Why Choose Us?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Award className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Certified Experts</h4>
              <p className="text-gray-600">Licensed professionals with proven expertise and industry certifications</p>
            </div>
            <div className="text-center bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Users className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Experienced Team</h4>
              <p className="text-gray-600">Skilled technicians with 15+ years of hands-on experience</p>
            </div>
            <div className="text-center bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <MapPin className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Wide Coverage</h4>
              <p className="text-gray-600">Serving all districts across Telangana with prompt service</p>
            </div>
            <div className="text-center bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Clock className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-800 mb-2">24/7 Support</h4>
              <p className="text-gray-600">Round-the-clock emergency services and customer support</p>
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

export default About;
