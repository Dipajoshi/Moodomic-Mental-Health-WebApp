import React from 'react';
import Header from '../Components/Header';
import HeroSection from '../Components/Home/HeroSection';
import FeatureSection from '../Components/Home/FeatureSection';
import DailyAffirmation from '../Components/Home/DailyAffirmation';
import TestimonialSection from '../Components/Home/Testimonial';
import Footer from '../Components/Footer';


const Home = () => {
  return (
    <div >
      <Header/>
      <HeroSection/>
      <DailyAffirmation/>
      <FeatureSection/>
      <TestimonialSection/>
      <Footer/>

    </div>
  );
};

export default Home;
