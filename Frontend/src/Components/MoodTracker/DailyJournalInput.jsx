import React, { useState } from 'react';
import Button from '../Button';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';

const moodOptions = [
  { label: '😊', value: 'Happy' },
  { label: '😢', value: 'Sad' },
  { label: '😠', value: 'Angry' },
  { label: '😨', value: 'Anxious' },
  { label: '😴', value: 'Tired' },
  { label: '😐', value: 'Neutral' },
  { label: '😔', value: 'Down' },
  { label: '🤩', value: 'Excited' },
  { label: '😤', value: 'Frustrated' },
  { label: '😇', value: 'Grateful' },
  { label: '🥰', value: 'Loved' },
  { label: '😎', value: 'Confident' },
  { label: '😭', value: 'Overwhelmed' },
  { label: '😬', value: 'Nervous' },
  { label: '😕', value: 'Confused' },
  { label: '😌', value: 'Calm' },
  { label: '😵‍💫', value: 'Stressed' },
  { label: '🤯', value: 'Mind Blown' },
  { label: '🫤', value: 'Meh' },
  { label: '😇', value: 'Peaceful' },
];

const DailyJournalInput = () => {
  const [selectedMoods, setSelectedMoods] = useState([]);
  const [journalText, setJournalText] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const toggleMood = (mood) => {
    setSelectedMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    );
  };

  const handleSave = async () => {
    if (selectedMoods.length === 0 || !journalText.trim()) {
      alert('Please select at least one mood and write something before saving!');
      return;
    }

    const journalData = {
      moods: selectedMoods,
      text: journalText.trim(),
    };

    try {
      setLoading(true);

      const token = localStorage.getItem('token');

      const response = await axios.post(`${BACKEND_BASE_URL}/api/journals`, journalData, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200 || response.status === 201) {
        alert('Journal saved successfully!');
        setSelectedMoods([]);
        setJournalText('');
      } else {
        alert('Failed to save journal');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong while saving your journal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-24 mt-20 mb-12 text-center">
      {/* Title moved outside the box */}
      <h2 className="text-4xl font-bold text-[#24305E] mb-6">
      Input Your Daily Mood Journal
      </h2>

      <div className="bg-[#F3FAFD] p-6 sm:p-10 md:p-12 rounded-2xl shadow-lg max-w-7xl mx-auto">
        <p className="text-gray-600 text-base sm:text-lg md:text-xl mb-6">
          Would you like to share what’s on your mind today? (Select emoji and proceed)
        </p>

        {/* Mood Selection */}
        <div className="flex justify-center gap-3 sm:gap-4 flex-wrap mb-4">
          {moodOptions.map((m) => (
            <button
              key={m.value}
              onClick={() => toggleMood(m.value)}
              className={`text-3xl sm:text-4xl px-4 py-2 rounded-full transition-all duration-200 border
                ${selectedMoods.includes(m.value)
                  ? 'bg-[#A8D0E6] border-[#24305E] scale-110'
                  : 'hover:bg-gray-100 border-transparent'}`}
              aria-pressed={selectedMoods.includes(m.value)}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Selected mood labels below emojis */}
        {selectedMoods.length > 0 && (
          <div className="mb-6 text-[#24305E] text-lg font-semibold">
            Selected Mood{selectedMoods.length > 1 ? 's' : ''}: {selectedMoods.join(', ')}
          </div>
        )}

        {/* Journal Textarea */}
        <textarea
          value={journalText}
          onChange={(e) => setJournalText(e.target.value)}
          placeholder="Please feel free to share your thoughts of today..."
          rows={6}
          className="w-full max-w-5xl mx-auto block p-6 sm:p-8 mb-6 border border-gray-300 rounded-3xl focus:outline-none focus:ring-2 focus:ring-[#A8D0E6] resize-none"
        />

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
          <Button
            onClick={handleSave}
            className="text-base sm:text-lg px-6 py-2"
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save 📝'}
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/view-journal')}
            className="text-base sm:text-lg px-6 py-2 border-[#A8D0E6] text-[#24305E]"
          >
            View Journal 📚
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DailyJournalInput;
