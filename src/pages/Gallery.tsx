import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ScrollToTop from '../components/ScrollToTop';
import { Button } from '@/components/ui/button';

// Simple Lightbox implementation for images and videos
const Lightbox = ({
  open,
  onClose,
  type,
  src,
  title,
  onPrev,
  onNext,
  showPrev,
  showNext,
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <button
        className="absolute top-4 right-4 text-white text-3xl font-bold"
        onClick={onClose}
        aria-label="Close"
      >
        &times;
      </button>
      {showPrev && (
        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/60 text-white rounded-full p-2 text-3xl"
          onClick={onPrev}
          aria-label="Previous"
        >
          &#8592;
        </button>
      )}
      {showNext && (
        <button
          className="absolute right-16 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/60 text-white rounded-full p-2 text-3xl"
          onClick={onNext}
          aria-label="Next"
        >
          &#8594;
        </button>
      )}
      <div className="max-w-4xl w-full flex flex-col items-center">
        {type === 'image' ? (
          <img src={src} alt={title} className="max-h-[80vh] rounded-lg shadow-2xl" />
        ) : (
          <div className="w-full aspect-video">
            <iframe
              src={src}
              title={title}
              className="w-full h-full rounded-lg shadow-2xl"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        )}
        <p className="mt-4 text-white text-lg">{title}</p>
      </div>
    </div>
  );
};

const Gallery = () => {
   const [activeTab, setActiveTab] = useState('images');
  const [lightbox, setLightbox] = useState({ open: false, type: '', src: '', title: '', index: 0 });
  const images = [
    {
      url: "../../images/gallery/sv1.png",
      title: "Modern Drilling Equipment",
      category: "Equipment"
    },
    {
      url: "../../images/gallery/sv2.png",
      title: "Borewell Installation Process",
      category: "Drilling"
    },
    {
      url: "../../images/gallery/sv3.png",
      title: "Pump Installation",
      category: "Installation"
    },
    {
      url: "../../images/gallery/sv4.png",
      title: "Quality Control Check",
      category: "Maintenance"
    },
    {
      url: "../../images/gallery/sv5.png",
      title: "Agricultural Borewell",
      category: "Agriculture"
    },
    {
      url: "../../images/gallery/sv6.png",
      title: "Water Testing",
      category: "Testing"
    },
    {
      url: "../../images/gallery/sv1.png",
      title: "Completed Project",
      category: "Completed"
    },
    {
      url: "../../images/gallery/sv7.png",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv8.jpg",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv9.png",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv10.png",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv11.png",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv12.jpg",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv13.png",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv14.png",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv15.png",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv16.png",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv17.png",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv18.png",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv19.jpg",
      title: "Team at Work",
      category: "Team"
    },
    {
      url: "../../images/gallery/sv20.png",
      title: "Team at Work",
      category: "Team"
    }
  ];

  const videos = [
    {
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "Borewell Drilling Process",
      description: "Complete drilling process from start to finish"
    },
    {
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "Pump Installation Guide",
      description: "Professional pump installation demonstration"
    },
    {
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "Borewell Cleaning Service",
      description: "How we clean and maintain borewells"
    },
    {
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "Customer Testimonial",
      description: "Happy customer sharing their experience"
    }
  ];

  const items = activeTab === 'images' ? images : videos;

  const openLightbox = (idx, type) => {
    const item = items[idx];
    setLightbox({
      open: true,
      type,
      src: type === 'image' ? item.url : item.url,
      title: item.title,
      index: idx,
    });
  };

  // Carousel navigation
  const handlePrev = () => {
    const prevIdx = (lightbox.index - 1 + items.length) % items.length;
    const item = items[prevIdx];
    setLightbox({
      ...lightbox,
      type: activeTab === 'images' ? 'image' : 'video',
      src: item.url,
      title: item.title,
      index: prevIdx,
    });
  };

  const handleNext = () => {
    const nextIdx = (lightbox.index + 1) % items.length;
    const item = items[nextIdx];
    setLightbox({
      ...lightbox,
      type: activeTab === 'images' ? 'image' : 'video',
      src: item.url,
      title: item.title,
      index: nextIdx,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-700 py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Gallery</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Take a look at our work, equipment, and satisfied customers across Telangana
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Navigation */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-4">
            <Button
              onClick={() => setActiveTab('images')}
              className={`px-8 py-3 transform hover:scale-105 transition-all duration-300 ${
                activeTab === 'images' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-blue-100'
              }`}
            >
              Photo Gallery
            </Button>
            <Button
              onClick={() => setActiveTab('videos')}
              className={`px-8 py-3 transform hover:scale-105 transition-all duration-300 ${
                activeTab === 'videos' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-blue-100'
              }`}
            >
              Video Gallery
            </Button>
          </div>
        </div>
      </section>

      {/* Image Gallery with Lightbox */}
      {activeTab === 'images' && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  className="w-full aspect-[16/9] overflow-hidden rounded-lg shadow-lg bg-gray-100 flex items-center justify-center focus:outline-none"
                  onClick={() => openLightbox(idx, 'image')}
                  aria-label={`Open image ${img.title}`}
                >
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Video Gallery with Lightbox */}
       {activeTab === 'videos' && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {videos.map((video, idx) => (
                <button
                  key={idx}
                  className="bg-gray-100 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 focus:outline-none w-full aspect-[16/9] flex flex-col"
                  onClick={() => openLightbox(idx, 'video')}
                  aria-label={`Open video ${video.title}`}
                >
                  <div className="w-full h-full flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                        <circle cx="32" cy="32" r="32" fill="white" fillOpacity="0.7"/>
                        <polygon points="26,20 48,32 26,44" fill="#2563eb"/>
                      </svg>
                    </div>
                    <iframe
                      src={video.url}
                      title={video.title}
                      className="w-full h-full pointer-events-none"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      tabIndex={-1}
                    ></iframe>
                  </div>
                  <div className="p-4 text-left w-full">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">{video.title}</h3>
                    <p className="text-gray-600 text-sm">{video.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal with Carousel */}
      <Lightbox
        open={lightbox.open}
        onClose={() => setLightbox({ open: false, type: '', src: '', title: '', index: 0 })}
        type={lightbox.type}
        src={lightbox.src}
        title={lightbox.title}
        onPrev={handlePrev}
        onNext={handleNext}
        showPrev={items.length > 1}
        showNext={items.length > 1}
      />

      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
};


export default Gallery;