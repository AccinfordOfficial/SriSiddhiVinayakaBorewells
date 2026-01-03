import React from 'react';
import { FaWater, FaRobot, FaCogs, FaCompressArrowsAlt } from 'react-icons/fa';

const services = [
  {
    icon: <FaWater className="text-blue-600 w-12 h-12 mb-4 animate-bounce" />,
    title: "Dia Borewells - 6½''",
    details: "Depth: 0 - 2200 feet",
    description:
      "Our Dia Borewells service offers high-capacity drilling up to 2200 feet, suitable for agricultural, industrial, and residential water needs. We use advanced rigs for efficient and reliable results.",
  },
  {
    icon: <FaRobot className="text-green-600 w-12 h-12 mb-4 animate-pulse" />,
    title: "Robo - 6½''",
    details: "Depth: 1300 - 1500 feet",
    description:
      "Robo borewell drilling is ideal for rocky terrains and urban environments. Our automated Robo rigs ensure precision and speed, reaching depths between 1300 and 1500 feet with minimal disruption.",
  },
  {
    icon: <FaCogs className="text-orange-500 w-12 h-12 mb-4 animate-spin-slow" />,
    title: "4¾'' Chain Mast",
    details: "Depth: up to 1000 feet",
    description:
      "Chain Mast drilling is perfect for narrow spaces and challenging locations. Our 4¾'' rigs can efficiently drill up to 1000 feet, ensuring water access even in compact areas.",
  },
  {
    icon: <FaCompressArrowsAlt className="text-purple-600 w-12 h-12 mb-4 animate-bounce" />,
    title: "6½'' Mini-Borewell",
    details: "Depth: 0 - 1800 feet",
    description:
      "Mini-Borewell services are designed for smaller plots and residential sites, offering reliable water solutions up to 1800 feet deep with minimal site impact.",
  },
];

// Custom slow spin animation for react-icons
const spinSlow = `
@keyframes spin-slow {
  0% { transform: rotate(0deg);}
  100% { transform: rotate(360deg);}
}
.animate-spin-slow {
  animation: spin-slow 3s linear infinite;
}
`;

const ExpertServices = () => (
  <section
    className="py-20 min-h-screen flex flex-col items-center justify-center relative"
    style={{
      backgroundImage: "url('../../images/borewell-bg.jpg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}
  >
    <style>{spinSlow}</style>
    {/* Overlay for readability */}
    <div className="absolute inset-0 bg-blue-900/70"></div>
    <div className="container mx-auto px-4 relative z-10">
      <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4 animate-fade-in">
        Expert Borewell Services
      </h2>
      <p className="text-lg text-center text-blue-100 mb-12 max-w-2xl mx-auto animate-fade-in delay-200">
        We provide a wide range of advanced borewell drilling solutions, tailored for every terrain and requirement. Our expert team ensures quality, reliability, and customer satisfaction in every project.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-white/90 rounded-2xl shadow-xl p-8 flex flex-col items-center text-center transform transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-fade-up"
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            {service.icon}
            <h3 className="text-2xl font-bold text-blue-800 mb-2">{service.title}</h3>
            <div className="text-blue-500 font-semibold mb-2">{service.details}</div>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ExpertServices;