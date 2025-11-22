import React from "react";
import { FaPenFancy, FaSmile, FaBookOpen, FaRobot, FaChartLine } from "react-icons/fa";

const steps = [
  {
    icon: <FaBookOpen />,
    title: "Daily Journaling",
    desc: "Write your thoughts and feelings in a quick and simple journal. It’s your safe space to reflect daily.Write your thoughts and feelings in a quick and simple journal. It’s your safe space to reflect daily.",
  },
  {
    icon: <FaPenFancy />,
    title: "Log Your Mood",
    desc: "Quickly jot down how you feel using emojis and short notes. Capture your emotions in seconds.",
  },
  {
    icon: <FaSmile />,
    title: "Track Emotions",
    desc: "See your daily moods over time and recognize emotional patterns with beautiful visual charts.",
  },
  {
    icon: <FaRobot />,
    title: "AI Chatbot Support",
    desc: "Get friendly AI assistance during tough moments. Chat, reflect, and feel heard anytime.",
  },
  {
    icon: <FaChartLine />,
    title: "Personalized Insights",
    desc: "Our AI summarizes your emotional journey and gives motivational quotes and self-care suggestions.",
  },
  {
    icon: <FaPenFancy />,
    title: "Reflect and Grow",
    desc: "Review past entries, understand your emotional journey, and grow with meaningful self-awareness.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-[#FDF8F3] flex items-center justify-center py-20 px-6 ">
      <div className="max-w-4xl m-auto">
        <h2 className="text-4xl font-bold text-center text-[#3D3D3D] mb-16">
          How MoodMate Works 🌱
        </h2>

        <div className="relative border-l-4 border-[#FFB74D] pl-10 space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="relative  ">
              <div className="absolute -left-10 top-1 text-[#FFB74D] bg-white rounded-full shadow-md w-10 h-10 flex items-center justify-center text-3xl z-10">
                {step.icon}
              </div>
              <div className="ml-6">
                <h3 className="text-2xl font-semibold text-[#3D3D3D]">
                  {step.title}
                </h3>
                <p className="text-gray-600 mt-2 text-lg leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
