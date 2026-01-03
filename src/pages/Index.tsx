
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ServiceHighlights from '../components/ServiceHighlights';
import AboutPreview from '../components/AboutPreview';
import ServicesOverview from '../components/ServicesOverview';
import TestimonialsPreview from '../components/TestimonialsPreview';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollToTop from '../components/ScrollToTop';
import ServiceGallery from '@/components/ServiceGallery';
import ExpertServices from '@/components/ExpertServices';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ServiceHighlights />
      <AboutPreview />
      <ExpertServices/>
      <ServicesOverview />
      <TestimonialsPreview />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
};

export default Index;
