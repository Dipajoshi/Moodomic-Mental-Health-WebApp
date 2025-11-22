import React from 'react';

const DoctorPageHero = () => {
  return (
    <section className="bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 py-6 md:py-10 rounded-xl shadow-sm mb-6">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          🩺 Find the Right Doctor for You
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
          Browse verified doctors, manage your subscriptions, and take a step toward better mental well-being.
        </p>
      </div>
    </section>
  );
};

export default DoctorPageHero;
