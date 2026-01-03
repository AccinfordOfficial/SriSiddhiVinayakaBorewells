
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollToTop from '../components/ScrollToTop';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-700 py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Terms of Service</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Please read these terms carefully before using our services
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <div className="mb-8">
              <p className="text-gray-600 mb-4">Last updated: {new Date().toLocaleDateString()}</p>
              <p className="text-gray-700 leading-relaxed">
                These Terms of Service ("Terms") govern your use of Siddi Vinayaka Borewells services. 
                By engaging our services, you agree to be bound by these Terms.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Services Description</h2>
                <p className="text-gray-600 mb-4">
                  Siddi Vinayaka Borewells provides the following services:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Borewell drilling for domestic, agricultural, and industrial purposes</li>
                  <li>Borewell cleaning and maintenance services</li>
                  <li>Submersible pump installation and repair</li>
                  <li>Emergency borewell services</li>
                  <li>Water quality testing and consultation</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Service Agreement</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Quotations and Pricing</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>All quotations are valid for 30 days from the date of issue</li>
                      <li>Prices may vary based on soil conditions and site accessibility</li>
                      <li>Additional charges may apply for unforeseen circumstances</li>
                      <li>Payment terms will be specified in the service agreement</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Work Schedule</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>Work schedules are subject to weather conditions</li>
                      <li>Client must provide site access and basic facilities</li>
                      <li>Any delays caused by client will be charged additionally</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Client Responsibilities</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Obtain necessary permits and approvals before work commencement</li>
                  <li>Provide accurate site information and access</li>
                  <li>Ensure site safety and clear access for equipment</li>
                  <li>Make timely payments as per agreed terms</li>
                  <li>Inform us of any site hazards or restrictions</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Warranties and Guarantees</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Service Warranty</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>We guarantee workmanship for 6 months from completion</li>
                      <li>Equipment warranties are as per manufacturer terms</li>
                      <li>Water availability cannot be guaranteed due to natural factors</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Limitations</h3>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>We are not liable for geological conditions beyond our control</li>
                      <li>Water quality and quantity depend on natural groundwater conditions</li>
                      <li>Force majeure events are excluded from our liability</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Payment Terms</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Advance payment may be required before work commencement</li>
                  <li>Final payment is due upon completion of work</li>
                  <li>Delayed payments may incur additional charges</li>
                  <li>All payments should be made in Indian Rupees</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Limitation of Liability</h2>
                <p className="text-gray-600">
                  Our liability is limited to the value of services provided. We are not liable for indirect, 
                  consequential, or punitive damages. Our total liability shall not exceed the contract value.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Termination</h2>
                <p className="text-gray-600">
                  Either party may terminate the service agreement with written notice. 
                  Payment for completed work will be due upon termination.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Governing Law</h2>
                <p className="text-gray-600">
                  These Terms are governed by the laws of India. Any disputes will be resolved 
                  through arbitration in Hyderabad, Telangana.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Information</h2>
                <p className="text-gray-600">
                  For questions about these Terms, please contact us:
                </p>
                <div className="mt-4 space-y-2 text-gray-600">
                  <p>Phone: +91 9553199969 / 9703691299 / 8054789999</p>
                  <p>Email: info@siddivinayakaborewells.com</p>
                  <p>Address: Hyderabad, Telangana</p>
                </div>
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

export default TermsOfService;
