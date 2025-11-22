import React from "react";

const values = [
  {
    icon: "🌱",
    title: "Empathy",
    description:
      "We believe in understanding human emotions deeply and compassionately, offering a safe space to express and heal.",
  },
  {
    icon: "💡",
    title: "Innovation",
    description:
      "We embrace technology and AI to build meaningful mental health tools that adapt and grow with you.",
  },
  {
    icon: "🔐",
    title: "Privacy-first",
    description:
      "Your personal thoughts and emotions are yours. We prioritize data privacy and ensure full confidentiality.",
  },
  {
    icon: "🤝",
    title: "User Empowerment",
    description:
      "We’re here to guide, not control. MoodMate gives you tools to understand yourself and take charge of your emotional well-being.",
  },
];

const OurValues = () => {
  return (
    <section className="bg-gradient-to-br from-[#f0f4ff] to-[#ffffff] py-20 px-6 sm:px-10 md:px-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-[#24305E] mb-14">
          What Drives Us 💖
        </h2>

        <div className="relative border-l-4 border-[#A8D0E6] pl-6 space-y-12">
          {values.map((val, idx) => (
            <div key={idx} className="relative">
              <div className="absolute -left-[1.2rem] top-1  w-6 h-6 rounded-full bg-[#A8D0E6] flex items-center justify-center text-white text-3xl">
                {val.icon}
              </div>
              <div className="ml-5 ">
              <h3 className="text-2xl font-semibold text-[#3F72AF] mb-1">{val.title}</h3>
              <p className="text-gray-700 text-md md:text-lg">{val.description}</p>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurValues;
