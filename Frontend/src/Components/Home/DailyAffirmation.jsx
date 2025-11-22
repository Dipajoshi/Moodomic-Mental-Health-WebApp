import React, { useEffect, useState } from "react";
import axios from "axios";

const BACKEND_BASE_URL = "http://localhost:5000"; 
const AFFIRMATION_API_URL = "http://localhost:8005/generate_affirmation_cards";

const AffirmationCardsDynamic = () => {
  const [affirmations, setAffirmations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch moods and journals from backend
  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No auth token found");

      // Fetch moods and journals concurrently
      const [moodsRes, journalsRes] = await Promise.all([
        axios.get(`${BACKEND_BASE_URL}/api/moods?limit=1000`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get(`${BACKEND_BASE_URL}/api/journals`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const moodsData = moodsRes.data.data || [];
      const journalsData = journalsRes.data || [];

      // Take latest 5 moods (by createdAt) and map to required format
      const sortedMoods = moodsData
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
        .map(({ primaryMood, subMood, intensity, description }) => ({
          primaryMood,
          subMood,
          intensity,
          description,
        }));

      // Take latest 5 journals (by createdAt) and map to required format
      const sortedJournals = journalsData
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
        .map(({ moods, text }) => ({
          moods,
          text,
        }));

      // Call affirmation generation API
      const affirmationRes = await axios.post(
        AFFIRMATION_API_URL,
        {
          moods: sortedMoods,
          journals: sortedJournals,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      setAffirmations(affirmationRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to load affirmations. Please try again.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading affirmations...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="my-10 mx-4 md:mx-20">
      <h2 className="text-3xl font-semibold text-[#24305E] mb-6 text-center">
        🌟 Personalized Affirmations
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {affirmations.map(({ title, message }, idx) => (
          <div
            key={idx}
            className="bg-[#A8D0E6] text-[#24305E] p-6 rounded-xl shadow-lg hover:scale-105 transition-transform cursor-pointer"
          >
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="italic leading-relaxed">{message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AffirmationCardsDynamic;
