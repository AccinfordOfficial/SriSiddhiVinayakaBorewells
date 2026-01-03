
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-900 to-blue-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Ready to start your borewell project? Contact us today for a free consultation and quote
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full p-3 rounded-lg bg-white/90 border border-white/30 focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="w-full p-3 rounded-lg bg-white/90 border border-white/30 focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full p-3 rounded-lg bg-white/90 border border-white/30 focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  />
                  <select className="w-full p-3 rounded-lg bg-white/90 border border-white/30 focus:ring-2 focus:ring-orange-400 focus:border-transparent">
                    <option>Select Service Type</option>
                    <option>Domestic Borewell Drilling</option>
                    <option>Agricultural Borewell Drilling</option>
                    <option>Industrial Borewell Drilling</option>
                    <option>Borewell Cleaning</option>
                    <option>Pump Installation</option>
                    <option>Emergency Service</option>
                  </select>
                  <textarea
                    placeholder="Project Details & Requirements"
                    rows={4}
                    className="w-full p-3 rounded-lg bg-white/90 border border-white/30 focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  ></textarea>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div className="grid gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 flex items-start space-x-4">
                  <Phone className="w-8 h-8 text-orange-400 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-2">Call Us</h4>
                    <p className="text-blue-100">Primary: +91 9553199969</p>
                    <p className="text-blue-100">Secondary: +91 9703691299</p>
                    <p className="text-blue-100">Third: +91 8054789999</p>
                    <p className="text-sm text-blue-200 mt-1">24/7 Emergency Support</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 flex items-start space-x-4">
                  <MapPin className="w-8 h-8 text-orange-400 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-2">Service Area</h4>
                    <p className="text-blue-100">
                      Hyderabad, Telangana<br />
                      All surrounding areas
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 flex items-start space-x-4">
                  <Clock className="w-8 h-8 text-orange-400 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-2">Working Hours</h4>
                    <p className="text-blue-100">Monday - Saturday: 7:00 AM - 8:00 PM</p>
                    <p className="text-blue-100">Sunday: 8:00 AM - 6:00 PM</p>
                    <p className="text-sm text-blue-200 mt-1">Emergency services available 24/7</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 flex items-start space-x-4">
                  <Mail className="w-8 h-8 text-orange-400 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-2">Email Us</h4>
                    <p className="text-blue-100">info@siddivinayakaborewells.com</p>
                    <p className="text-blue-100">quotes@siddivinayakaborewells.com</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
