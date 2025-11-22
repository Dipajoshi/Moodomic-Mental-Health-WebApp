import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import DoctorHeader from "../../Components/Doctor/DoctorHeader";
import { BACKEND_BASE_URL } from "../../utils/config";

const AI_BASE_URL = "http://localhost:8005"; // AI backend

export default function AIReport() {
  const { userId } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [moodReport, setMoodReport] = useState(null);
  const [journalReport, setJournalReport] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setError("");
        setLoading(true);

        // Get full history (moods + journals)
        const historyRes = await axios.get(
          `${BACKEND_BASE_URL}/api/doctors/users/${userId}/history`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const { moods = [], journals = [] } = historyRes.data;

        // Limit to last 7 entries
        const latestMoods = moods.slice(0, 7).map((m) => ({
          primaryMood: m.primaryMood,
          subMood: m.subMood,
          intensity: m.intensity,
          description: m.description,
        }));

        const latestJournals = journals.slice(0, 7).map((j) => ({
          moods: j.moods,
          text: j.text,
        }));

        // AI analysis - Mood Report
        const moodAIRes = await axios.post(
          `${AI_BASE_URL}/advanced_mood_report`,
          latestMoods,
          { headers: { "Content-Type": "application/json" } }
        );
        setMoodReport(moodAIRes.data);

        // AI analysis - Journal Report
        const journalAIRes = await axios.post(
          `${AI_BASE_URL}/advanced_journal_report`,
          latestJournals,
          { headers: { "Content-Type": "application/json" } }
        );
        setJournalReport(journalAIRes.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load AI reports.");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [userId, token]);

  // Styled Loading Screen
  if (loading) {
    return (
      <>
        <DoctorHeader />
        <div className="pt-24 flex items-center justify-center min-h-screen bg-gray-100">
          <p className="text-lg font-medium text-gray-600 animate-pulse">
            Generating AI Report...
          </p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <DoctorHeader />
        <div className="pt-24 p-6 text-center text-red-600 bg-gray-100 min-h-screen">
          {error}
        </div>
      </>
    );
  }

  return (
    <>
      <DoctorHeader />
      <div className="pt-24 max-w-6xl mx-auto p-6 bg-white shadow-lg rounded-lg space-y-10 min-h-screen">
        {/* Mood Report */}
        {moodReport && (
          <section>
            <h2 className="text-3xl font-bold mb-4 text-center">
              Weekly Mood Report
            </h2>
            <p className="whitespace-pre-line mb-6">
              {moodReport.combinedReport?.replace(/\*\*/g, "")}
            </p>
            <div className="space-y-4">
              {moodReport.moods?.map((m, i) => (
                <div
                  key={i}
                  className="border rounded-md p-4 bg-gray-50 shadow-sm"
                >
                  <p>
                    <strong>Primary Mood:</strong> {m.primaryMood} <br />
                    <strong>Sub Mood:</strong> {m.subMood} <br />
                    <strong>Intensity:</strong> {m.intensity} <br />
                    <strong>Description:</strong> {m.description} <br />
                    <strong>Predicted Emotion:</strong> {m.predictedEmotion}{" "}
                    <br />
                    <strong>Energy Class:</strong> {m.energyClass} <br />
                    <strong>Thought Class:</strong> {m.thoughtClass} <br />
                    <strong>Social Class:</strong> {m.socialClass} <br />
                    <strong>Self Talk Class:</strong> {m.selfTalkClass} <br />
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Journal Report */}
        {journalReport && (
          <section>
            <h2 className="text-3xl font-bold mb-4 text-center">
              Weekly Journal Report
            </h2>
            <p className="whitespace-pre-line mb-6">
              {journalReport.combinedReport?.replace(/\*\*/g, "")}
            </p>
            <div className="space-y-4">
              {journalReport.journals?.map((j, i) => (
                <div
                  key={i}
                  className="border rounded-md p-4 bg-gray-50 shadow-sm"
                >
                  <p>
                    <strong>Moods:</strong> {j.moods.join(", ")} <br />
                    <strong>Text:</strong> {j.text} <br />
                    <strong>Predicted Emotion:</strong> {j.predictedEmotion}{" "}
                    <br />
                    <strong>Energy Class:</strong> {j.energyClass} <br />
                    <strong>Thought Class:</strong> {j.thoughtClass} <br />
                    <strong>Social Class:</strong> {j.socialClass} <br />
                    <strong>Self Talk Class:</strong> {j.selfTalkClass} <br />
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
