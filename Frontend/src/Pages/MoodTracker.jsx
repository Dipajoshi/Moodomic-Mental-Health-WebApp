import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import MoodInput from '../Components/MoodTracker/MoodInput';
import MoodCalendar from '../Components/MoodTracker/MoodCalendar';
import DailyJournalInput from '../Components/MoodTracker/DailyJournalInput';
import { BACKEND_BASE_URL } from '../utils/config';
import { Link } from 'react-router-dom';

const MoodTracker = () => {
  const [moodEntries, setMoodEntries] = useState([]);

  const fetchMoods = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${BACKEND_BASE_URL}/api/moods?limit=1000`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const moods = Array.isArray(res.data?.data) ? res.data.data : [];
      setMoodEntries(moods);
    } catch (err) {
      console.error('Failed to fetch mood entries:', err);
    }
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  return (
    <div className="bg-[#EAF6FB] min-h-screen">
      <Header />
      <MoodInput onMoodSaved={fetchMoods} />
      <MoodCalendar moods={moodEntries} />
      <DailyJournalInput />

      <div className="flex justify-center mt-8">
        <Link
          to="/mood-reports"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md"
        >
          View Detailed Reports of your mood and journal →
        </Link>
      </div>

      <Footer />
    </div>
  );
};

export default MoodTracker;
