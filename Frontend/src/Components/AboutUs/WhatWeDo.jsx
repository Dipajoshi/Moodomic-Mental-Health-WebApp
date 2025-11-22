import React from 'react';
import { FaHandsHelping, FaHeartbeat, FaLightbulb } from 'react-icons/fa';

const WhatWeDo = () => {
  const services = [
    {
      icon: <FaHandsHelping className="text-red-500 text-6xl mb-4" />,
      title: 'Community Support',
      description: 'We connect individuals with life-saving blood donors, ensuring swift and reliable support during emergencies.',
    },
    {
      icon: <FaHeartbeat className="text-red-500 text-6xl mb-4" />,
      title: 'Health Awareness',
      description: 'Our platform promotes health awareness and educates the community about the importance of timely blood donation.',
    },
    {
      icon: <FaLightbulb className="text-red-500 text-6xl mb-4" />,
      title: 'Innovative Technology',
      description: 'Using AI and machine learning, we make finding the right donor faster, easier, and more accurate.',
    },
  ];

  return (
    <div className="py-12 px-6 bg-gray-200">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">What We Do</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white shadow-md hover:shadow-lg transition-shadow duration-300 p-8 rounded-lg flex flex-col items-center text-center"
          >
            {service.icon}
            <h3 className="text-2xl font-semibold mb-4 text-gray-900">{service.title}</h3>
            <p className="text-gray-600 leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatWeDo;
