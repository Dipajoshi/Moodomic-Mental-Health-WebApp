import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const faqData = [
  {
    question: 'How does BloodLink connect donors with recipients?',
    answer: 'BloodLink uses AI-based matching algorithms to recommend the nearest and most compatible blood donors based on location, blood type, and availability.',
  },
  {
    question: 'Is BloodLink available as a mobile app?',
    answer: 'Yes, BloodLink is available on both web and mobile platforms to ensure easy access for everyone in need.',
  },
  {
    question: 'Is my personal information safe on BloodLink?',
    answer: 'Absolutely. We prioritize data security and use advanced encryption methods to keep your personal information private and secure.',
  },
  {
    question: 'Can I track my donation history?',
    answer: 'Yes, BloodLink provides a user dashboard where donors can view their past donations and recipients they have helped.',
  },
  {
    question: 'Is there a fee for using BloodLink?',
    answer: 'No, BloodLink is a free service dedicated to saving lives by connecting donors and recipients at no cost.',
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAnswer = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 flex flex-col justify-center items-center bg-gray-400 mb-8 mt-8">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-center">Frequently Asked Questions</h2>
      <div className="space-y-3 sm:space-y-4 w-full max-w-5xl">
        {faqData.map((faq, index) => (
          <div key={index} className="border-b pb-2">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleAnswer(index)}
            >
              <h3 className="text-base sm:text-lg lg:text-xl font-semibold">{faq.question}</h3>
              {activeIndex === index ? (
                <FaChevronUp className="text-red-600" />
              ) : (
                <FaChevronDown className="text-gray-600" />
              )}
            </div>
            {activeIndex === index && (
              <p className="mt-2 text-sm sm:text-base lg:text-lg text-gray-700">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
