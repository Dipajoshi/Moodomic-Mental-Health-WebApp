import React from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import MoodReport from '../Components/MoodTracker/MoodInsight'; 
import JournalReport from '../Components/MoodTracker/JournalReport';

const MoodReportsPage = () => {
  return (
    <div className="bg-[#EAF6FB] min-h-screen">
      <Header />
      <div className='pt-20'></div>
      <div className="max-w-7xl mx-auto p-6">
                <JournalReport />

        <div className="my-12" />
                <MoodReport />

        
      </div>
    </div>
  );
};

export default MoodReportsPage;
