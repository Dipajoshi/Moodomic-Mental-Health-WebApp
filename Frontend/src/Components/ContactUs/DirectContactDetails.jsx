import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const DirectContactDetails = () => {
  return (
    <div className="p-6 md:p-12 flex flex-col items-center text-center w-full bg-gray-300 space-y-8 ">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 ">Direct Contact Details</h2>
      <p className="text-base md:text-lg text-gray-600 mb-6">Reach us anytime using the following details:</p>
      
      {/* Contact Details */}
      <div className="flex flex-col gap-6 md:flex-row md:gap-12 lg:gap-24 justify-center">
        <div className="flex items-center gap-3 text-gray-700">
          <FaPhoneAlt className="text-red-500 text-xl" />
          <span className="text-base md:text-lg lg:text-xl font-semibold">Phone: 9864255144</span>
        </div>
        <div className="flex items-center gap-3 text-gray-700">
          <FaEnvelope className="text-red-500 text-xl" />
          <span className="text-base md:text-lg lg:text-xl font-semibold">Email: bloodstar@example.com</span>
        </div>
        <div className="flex items-center gap-3 text-gray-700">
          <FaMapMarkerAlt className="text-red-500 text-xl" />
          <span className="text-base md:text-lg lg:text-xl font-semibold">Address: Mahendranagar, Kanchanpur, Nepal</span>
        </div>
      </div>
    </div>
  );
};

export default DirectContactDetails;
