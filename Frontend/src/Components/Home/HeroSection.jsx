import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../Button';
import RelaxImg from '../../assets/chatbot.svg';      
import ChatbotImg from '../../assets/Meditation.svg';  

const HeroSection = () => {
  const navigate = useNavigate(); 

  return (
    <section className="text-center py-12 pt-[5rem] px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-[#24305E] mb-8">
        Your Mental Health Matters: Get Support, Anytime, Anywhere.
      </h1>
      <p className="md:text-2xl text-[#24305E] mb-4">
        Chat with our AI-powered mental health assistant for emotional support and practical guidance
      </p>

      <div className="flex flex-col md:flex-row justify-center items-center gap-24">
        <img
          src={RelaxImg}
          alt="Relaxing Illustration"
          className="w-32 md:w-80 h-auto"
        />

        <Button className="text-2xl" onClick={() => navigate('/chatbot')}>
          Start Chatting 🤗
        </Button>

        <img
          src={ChatbotImg}
          alt="Chatbot Illustration"
          className="w-32 md:w-96 h-auto"
        />
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-4 text-[#24305E] font-medium text-sm md:text-base">
        <span className="bg-white/80 text-2xl px-4 py-2 rounded-full shadow-sm">✅ 24/7 AI Support</span>
        <span className="bg-white/80 text-2xl px-4 py-2 rounded-full shadow-sm">💬 Private & Secure</span>
        <span className="bg-white/80 text-2xl px-4 py-2 rounded-full shadow-sm">🌈 Mood Tracking</span>
      </div>

      <span className="float-emoji">💬</span>
    </section>
  );
};

export default HeroSection;
