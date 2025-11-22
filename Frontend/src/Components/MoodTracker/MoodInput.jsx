import React, { useState } from 'react';
import axios from 'axios';
import Button from '../Button';
import { BACKEND_BASE_URL } from '../../utils/config';

const moodMap = {
  Joy: ['Serenity', 'Ecstasy', 'Happiness', 'Delight', 'Pride'],
  Trust: ['Acceptance', 'Admiration', 'Affection'],
  Fear: ['Apprehension', 'Terror', 'Panic'],
  Surprise: ['Amazement', 'Shock', 'Confusion'],
  Sadness: ['Grief', 'Pensiveness', 'Disappointment'],
  Disgust: ['Boredom', 'Loathing', 'Contempt'],
  Anger: ['Rage', 'Annoyance', 'Frustration'],
  Anticipation: ['Interest', 'Curiosity', 'Vigilance'],
};

const moodEmojis = {
  // Sub Moods
  Serenity: "🧘", Ecstasy: "🤩", Happiness: "😊", Delight: "😁", Pride: "🎖️",
  Acceptance: "🤝", Admiration: "👏", Affection: "❤️",
  Apprehension: "😟", Terror: "😱", Panic: "😰",
  Amazement: "😲", Shock: "😳", Confusion: "😕",
  Grief: "😭", Pensiveness: "🤔", Disappointment: "😞",
  Boredom: "😐", Loathing: "🤢", Contempt: "😒",
  Rage: "😡", Annoyance: "😠", Frustration: "😤",
  Interest: "👀", Curiosity: "🧐", Vigilance: "👁️",

  // Primary Moods
  Joy: "😄",
  Trust: "🤗",
  Fear: "😨",
  Surprise: "😯",
  Sadness: "😢",
  Disgust: "🤮",
  Anger: "😠",
  Anticipation: "🤔",
};

const moodDescriptions = {
  Serenity: "A calm and peaceful state.",
  Ecstasy: "Intense joy and excitement.",
  Happiness: "Feeling good and positive.",
  Delight: "Pleasant surprise or joy.",
  Pride: "Feeling proud of oneself.",
  Acceptance: "Welcoming and open-minded.",
  Admiration: "Respect and approval.",
  Affection: "Warmth and love for someone.",
  Apprehension: "Worried something bad may happen.",
  Terror: "Extreme fear.",
  Panic: "Sudden overwhelming fear.",
  Amazement: "Surprised in a good way.",
  Shock: "Stunned by something unexpected.",
  Confusion: "Unclear or uncertain feelings.",
  Grief: "Deep sorrow from loss.",
  Pensiveness: "Deep in thought or sad reflection.",
  Disappointment: "Let down or unfulfilled expectations.",
  Boredom: "Uninterested or restless.",
  Loathing: "Strong dislike or disgust.",
  Contempt: "Feeling something is beneath you.",
  Rage: "Explosive anger.",
  Annoyance: "Irritated by something minor.",
  Frustration: "Blocked from reaching a goal.",
  Interest: "Curious about something.",
  Curiosity: "Eager to learn or explore.",
  Vigilance: "On alert or cautious.",
  Joy: "Feeling of great pleasure and happiness.",
  Trust: "Firm belief in reliability or truth.",
  Fear: "An unpleasant emotion caused by threat.",
  Surprise: "Feeling of mild astonishment.",
  Sadness: "Emotional pain or sorrow.",
  Disgust: "Revulsion or profound disapproval.",
  Anger: "Strong feeling of annoyance or hostility.",
  Anticipation: "Expectation or prediction of something."
};

const MoodInput = ({ onMoodSaved }) => {
  const [primaryMood, setPrimaryMood] = useState('');
  const [subMood, setSubMood] = useState('');
  const [intensity, setIntensity] = useState(3);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const subMoods = primaryMood ? moodMap[primaryMood] : [];

  const handleSave = async () => {
    if (!primaryMood || !subMood || !description) {
      alert('Please fill in all fields.');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('token');

      await axios.post(`${BACKEND_BASE_URL}/api/moods`, {
        primaryMood,
        subMood,
        intensity,
        description,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      alert('Mood saved successfully!');
      setPrimaryMood('');
      setSubMood('');
      setIntensity(3);
      setDescription('');
      if (onMoodSaved) onMoodSaved();
    } catch (error) {
      console.error('Error saving mood:', error);
      const msg = error?.response?.data?.error || 'Something went wrong!';
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 text-center rounded-md shadow-md mx-auto">
      <h2 className="text-4xl font-bold text-[#24305E] mt-[4rem] mb-10">Track Your Mood</h2>

      {/* Primary Mood Selection */}
      <div className="mb-10">
        <label className="block text-xl font-medium text-[#24305E] mb-2">Primary Mood</label>
        <div className="flex flex-wrap justify-center gap-3">
          {Object.keys(moodMap).map((mood) => (
            <button
              key={mood}
              title={moodDescriptions[mood]}
              onClick={() => {
                setPrimaryMood(mood);
                setSubMood('');
              }}
              className={`px-4 py-2 rounded-full text-xl font-semibold border transition-all ${
                primaryMood === mood
                  ? 'bg-[#A8D0E6] border-[#24305E]'
                  : 'hover:bg-gray-100 border-gray-300'
              }`}
            >
              {moodEmojis[mood]} {mood}
            </button>
          ))}
        </div>

        {/* Optional Description below selection */}
        {primaryMood && moodDescriptions[primaryMood] && (
          <p className="mt-3 text-sm text-gray-600 italic">
            {moodDescriptions[primaryMood]}
          </p>
        )}
      </div>

      {/* Sub Mood Selection */}
      {primaryMood && (
        <div className="mb-10">
          <label className="block text-lg font-medium text-[#24305E] mb-2">Sub Mood</label>
          <div className="flex flex-wrap justify-center gap-3">
            {subMoods.map((sub) => (
              <button
                key={sub}
                title={moodDescriptions[sub]}
                onClick={() => setSubMood(sub)}
                className={`px-4 py-2 rounded-full text-xl font-semibold border transition-all ${
                  subMood === sub
                    ? 'bg-[#A8D0E6] border-[#24305E]'
                    : 'hover:bg-gray-100 border-gray-300'
                }`}
              >
                {moodEmojis[sub]} {sub}
              </button>
            ))}
          </div>

          {subMood && moodDescriptions[subMood] && (
            <p className="mt-3 text-sm text-gray-600 italic">
              {moodDescriptions[subMood]}
            </p>
          )}
        </div>
      )}

      {/* Intensity */}
      <div className="mb-10">
        <label className="block mb-2 text-lg font-medium text-[#24305E]">
          Intensity (1-5)
        </label>
        <div className="flex justify-center space-x-3">
          {[1, 2, 3, 4, 5].map((level) => (
            <button
              key={level}
              onClick={() => setIntensity(level)}
              className={`w-10 h-10 rounded-full font-bold border ${
                intensity === level
                  ? 'bg-[#A8D0E6] border-[#24305E]'
                  : 'hover:bg-gray-100 border-gray-300'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="mb-6">
        <label className="block mb-2 text-lg font-medium text-[#24305E]">
          Describe how you're feeling
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write your thoughts..."
          className="w-full md:w-[40rem] p-3 border border-gray-300 rounded-3xl focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
        />
      </div>

      <Button
        className="text-base sm:text-lg px-6"
        onClick={handleSave}
        disabled={loading}
      >
        {loading ? 'Saving...' : 'Save Mood 🤗'}
      </Button>
    </div>
  );
};

export default MoodInput;
