import React from 'react';
import { FaSmile, FaComments, FaChartLine, FaLock } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // assuming you’re using React Router

const features = [
  {
    icon: <FaSmile className="text-4xl text-[#24305E]" />,
    title: 'Mood Tracker',
    desc: 'Understand your emotions daily with easy logging and journaling.',
  },
  {
    icon: <FaComments className="text-4xl text-[#24305E]" />,
    title: 'AI Chat Support',
    desc: 'Talk anytime with our judgment-free, always-available AI assistant.',
  },
  {
    icon: <FaChartLine className="text-4xl text-[#24305E]" />,
    title: 'Insights',
    desc: 'Discover patterns and trends in your mood for personal growth.',
  },
  {
    icon: <FaLock className="text-4xl text-[#24305E]" />,
    title: 'Privacy First',
    desc: 'Your data stays yours. We offer optional sessions with professionals.',
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-16 px-6 text-center bg-[#A8D0E6]/30">
      <div className="max-w-6xl mx-auto">
        {/* Top Row with Heading and Link */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#24305E] text-center md:text-left">
            Why Choose MoodoMic?
          </h2>
          <Link
            to="/about-us"
            className="mt-4 md:mt-0 text-[#24305E] bg-white shadow-sm hover:shadow-md hover:bg-[#f5faff] border border-[#24305E] px-4 py-2 rounded-lg text-sm transition-all duration-300"
          >
            Know more about MoodoMic →
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="mb-4 flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-[#24305E] mb-2">{feature.title}</h3>
              <p className="text-[#555] text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
