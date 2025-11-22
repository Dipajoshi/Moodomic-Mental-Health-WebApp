import React from "react";
import { FaRegHeart, FaLaptop, FaBrain } from "react-icons/fa"; // Icons for heart, laptop, and brain

const OurStory = () => {
  return (
    <section className="bg-[#F3FAFD] py-20 px-6 sm:px-10 md:px-16">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-[#24305E] mb-12">Our Story / Why This Project ❤️</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="mb-6">
              <FaRegHeart className="text-red-500 text-5xl mx-auto mb-4" />
            </div>
            <h3 className="text-xl font-semibold text-[#24305E]">Inspiration from Real-Life Situations</h3>
            <p className="text-md text-gray-600 mt-4">
              The idea for MoodMate emerged from real-life struggles with understanding emotions and mental health. We wanted to create a platform that can help people better track and understand their feelings, to not only improve their mental well-being but also create a safe space for self-reflection.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="mb-6">
              <FaLaptop className="text-blue-500 text-5xl mx-auto mb-4" />
            </div>
            <h3 className="text-xl font-semibold text-[#24305E]">Helping People Track Mood for Emotional Clarity</h3>
            <p className="text-md text-gray-600 mt-4">
              Many people struggle with emotional clarity, and tracking one's mood over time can be the first step towards better emotional awareness. With MoodMate, we offer users an intuitive tool to track their feelings and gain insights to improve their mental health and decision-making.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="mb-6">
              <FaBrain className="text-green-500 text-5xl mx-auto mb-4" />
            </div>
            <h3 className="text-xl font-semibold text-[#24305E]">Bridging Tech and Mental Health</h3>
            <p className="text-md text-gray-600 mt-4">
              With the growing importance of mental health awareness, we saw an opportunity to leverage technology in an impactful way. By bridging tech and mental health, we hope to create a platform that supports users in understanding their emotional journey while offering them the right tools for mental well-being.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
