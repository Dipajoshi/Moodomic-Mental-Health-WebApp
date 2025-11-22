import React, { useEffect, useState } from "react";
import axios from "axios";

const BACKEND_BASE_URL = "http://localhost:5000"; 
const AI_BASE_URL = "http://localhost:8005"; 

const MoodReport = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [report, setReport] = useState(null);

  // Fetch last 7 days moods
  const fetchLast7DaysMoods = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("token");
      const res = await axios.get(`${BACKEND_BASE_URL}/api/moods?limit=7`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.data || !Array.isArray(res.data.data)) {
        throw new Error("Invalid moods data");
      }

      // Transform data into the expected format for AI backend
      const moodsForReport = res.data.data.map((mood) => ({
        primaryMood: mood.primaryMood,
        subMood: mood.subMood,
        intensity: mood.intensity,
        description: mood.description,
      }));

      // Call AI backend to get detailed mood report
      const aiRes = await axios.post(
        `${AI_BASE_URL}/advanced_mood_report`,
        moodsForReport,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!aiRes.data) {
        throw new Error("No report data returned");
      }

      setReport(aiRes.data);
    } catch (err) {
      console.error("Error fetching mood report:", err);
      setError(err.message || "Failed to load mood report");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLast7DaysMoods();
  }, []);

  if (loading) return <p>Loading mood report...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!report) return null;

  // Clean the combinedReport text by removing ** markdown bold syntax
  const cleanCombinedReport = report.combinedReport.replace(/\*\*/g, "");

  // Render the combined report summary and list of moods
  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow rounded-md">
      <h2 className="text-3xl font-bold mb-4 text-center">Weekly Mood Report</h2>

      <section className="mb-6 whitespace-pre-line text-gray-700">
        <h3 className="text-xl font-semibold mb-2">Summary & Insights:</h3>
        <p>{cleanCombinedReport}</p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold mb-4">Detailed Mood Entries</h3>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {report.moods.map((mood, idx) => (
            <div
              key={idx}
              className="border rounded-md p-4 bg-gray-50 shadow-sm"
            >
              <p>
                <strong>Primary Mood:</strong> {mood.primaryMood} <br />
                <strong>Sub Mood:</strong> {mood.subMood} <br />
                <strong>Intensity:</strong> {mood.intensity} <br />
                <strong>Description:</strong> {mood.description} <br />
                <strong>Predicted Emotion:</strong> {mood.predictedEmotion} <br />
                <strong>Energy Class:</strong> {mood.energyClass} <br />
                <strong>Thought Class:</strong> {mood.thoughtClass} <br />
                <strong>Social Class:</strong> {mood.socialClass} <br />
                <strong>Self Talk Class:</strong> {mood.selfTalkClass} <br />
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MoodReport;
