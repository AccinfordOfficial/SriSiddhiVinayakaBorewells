import React, { useState } from 'react';

const images = [
  { url: '../../images/gallery/sv1.png', title: 'Modern Drilling Equipment' },
  { url: '../../images/gallery/sv2.png', title: 'Borewell Installation Process' },
  { url: '../../images/gallery/sv3.png', title: 'Pump Installation' },
  { url: '../../images/gallery/sv4.png', title: 'Quality Control Check' },
  { url: '../../images/gallery/sv5.png', title: 'Agricultural Borewell' },
  { url: '../../images/gallery/sv6.png', title: 'Water Testing' },
  { url: '../../images/gallery/sv7.png', title: 'Team at Work' },
  { url: '../../images/gallery/sv8.jpg', title: 'Team at Work' },
  { url: '../../images/gallery/sv9.png', title: 'Team at Work' },
  { url: '../../images/gallery/sv10.png', title: 'Team at Work' },
];

const ServiceGallery = () => {
  const [current, setCurrent] = useState(0);

  const goTo = (idx: number) => setCurrent(idx);
  const prev = () => setCurrent((current - 1 + images.length) % images.length);
  const next = () => setCurrent((current + 1) % images.length);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
      {/* Heading and Paragraph */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">Our Service Gallery</h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto drop-shadow">
          Explore our range of borewell services, modern equipment, and dedicated team in action. Each photo showcases our commitment to quality and customer satisfaction.
        </p>
      </div>
      {/* Carousel Image */}
      <div className="relative flex items-center justify-center">
        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/60 text-white rounded-full p-3 text-3xl"
          onClick={prev}
          aria-label="Previous"
        >
          &#8592;
        </button>
        <img
          src={images[current].url}
          alt={images[current].title}
          className="object-contain max-h-screen w-full"
        />
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/60 text-white rounded-full p-3 text-3xl"
          onClick={next}
          aria-label="Next"
        >
          &#8594;
        </button>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              className={`w-3 h-3 rounded-full ${current === idx ? 'bg-white' : 'bg-white/40'} border border-white`}
              onClick={() => goTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-white text-lg font-semibold bg-black/40 px-4 py-2 rounded">
          {images[current].title}
        </div>
      </div>
    </div>
  );
};

export default ServiceGallery;