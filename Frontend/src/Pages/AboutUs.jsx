import React from 'react';
import Header from '../Components/Header'
import AboutIntro from '../Components/AboutUs/AboutIntro';
import Values from '../Components/AboutUs/Values'
import MeetTheTeam from '../Components/AboutUs/MeetTheTeam';
import OurStory from '../Components/AboutUs/OurStory';
import HowItWorks from '../Components/AboutUs/HowItWorks'
import Footer from '../Components/Footer';

 
const AboutUs = () => {
  return (
    <div>
      <Header/>
      <AboutIntro />
      <Values/>
      <MeetTheTeam/>
      <OurStory/>
      <HowItWorks/>
      <Footer/> 
      
    </div>
  );
};

export default AboutUs;
