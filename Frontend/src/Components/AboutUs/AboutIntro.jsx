import React from "react";
import {
  HeartPulse,
  MessageCircleHeart,
  BrainCircuit,
  Users,
} from "lucide-react";

const AboutIntro = () => {
  return (
    <div className="bg-gradient-to-b from-[#EAF6FF] to-white pt-[5rem]  pb-8 px-4 sm:px-8 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-[#24305E] mb-6 md:mb-10 tracking-tight">
          What We Do
        </h2>

        <p className="text-base md:text-lg text-gray-700 mb-10 md:mb-16 leading-7 md:leading-8 max-w-3xl mx-auto">
          <span className="text-[#3F72AF] font-semibold">MoodMate</span> is your
          personal <span className="font-medium">mental well-being companion</span>,
          crafted to help you express, understand, and grow through emotional awareness.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10 text-left">
          {/* 1. Our Mission */}
          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <HeartPulse className="text-[#3F72AF]" size={30} />
              <h3 className="text-xl md:text-2xl font-semibold text-[#24305E]">Our Mission</h3>
            </div>
            <p className="text-gray-700 text-sm md:text-base leading-6 md:leading-7">
              To promote emotional self-awareness and mental clarity by providing a safe,
              supportive platform for daily journaling and mood tracking.
            </p>
          </div>

          {/* 2. Why We Built It */}
          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <BrainCircuit className="text-[#3F72AF]" size={30} />
              <h3 className="text-xl md:text-2xl font-semibold text-[#24305E]">Why We Built It</h3>
            </div>
            <p className="text-gray-700 text-sm md:text-base leading-6 md:leading-7">
              In a world full of noise and stress, we saw the need for a space where people
              can check in with themselves, without judgment—guided by empathy and technology.
            </p>
          </div>

          {/* 3. How It Helps */}
          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <MessageCircleHeart className="text-[#3F72AF]" size={30} />
              <h3 className="text-xl md:text-2xl font-semibold text-[#24305E]">How It Helps</h3>
            </div>
            <p className="text-gray-700 text-sm md:text-base leading-6 md:leading-7">
              MoodMate helps you track your moods, write your thoughts, and receive insights
              powered by AI to understand emotional patterns and improve your mental health.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 hover:shadow-lg transition">
            <div className="flex items-center gap-4 mb-4">
              <Users className="text-[#3F72AF]" size={30} />
              <h3 className="text-xl md:text-2xl font-semibold text-[#24305E]">Supportive Connections</h3>
            </div>
            <p className="text-gray-700 text-sm md:text-base leading-6 md:leading-7">
              We offer sessions with verified professionals and create opportunities for users
              to connect and grow together in a safe, supportive community.
            </p>
          </div>
        </div>

        <p className="mt-14 text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-6 md:leading-7">
          Whether you're feeling <span className="text-[#FFD166] font-semibold">joyful</span>,{" "}
          <span className="text-[#EF476F] font-semibold">anxious</span>, or just a little{" "}
          <span className="text-[#118AB2] font-semibold">lost</span>, MoodMate is here to
          listen, support, and grow with you 🌿
        </p>
      </div>
    </div>
  );
};

export default AboutIntro;
