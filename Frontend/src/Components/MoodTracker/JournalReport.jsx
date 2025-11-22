import React, { useEffect, useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

const BACKEND_BASE_URL = "http://localhost:5000"; // your main backend URL
const AI_BASE_URL = "http://localhost:8005"; // your AI service backend URL

const JournalReport = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [report, setReport] = useState(null);

  // Fetch last 7 journals
  const fetchLast7Journals = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("token");
      const res = await axios.get(`${BACKEND_BASE_URL}/api/journals?limit=7`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.data || !Array.isArray(res.data)) {
        throw new Error("Invalid journals data");
      }

      // Prepare data in expected format for AI backend
      const journalsForReport = res.data.map((journal) => ({
        moods: journal.moods,
        text: journal.text,
      }));

      // Call AI backend to get detailed journal report
      const aiRes = await axios.post(
        `${AI_BASE_URL}/advanced_journal_report`,
        journalsForReport,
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
      console.error("Error fetching journal report:", err);
      setError(err.message || "Failed to load journal report");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchLast7Journals();
  }, []);

  if (loading) return <p>Loading journal report...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!report) return null;

  return (
    <div className="max-w-6xl mt-20 mx-auto p-6 bg-white shadow rounded-md">
      <h2 className="text-3xl font-bold mb-4 text-center">Weekly Journal Report</h2>

      <section className="mb-6 text-gray-700">
        <h3 className="text-xl font-semibold mb-2">Summary & Insights:</h3>
        <div className="prose max-w-none">
          <ReactMarkdown>{report.combinedReport}</ReactMarkdown>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-4">Detailed Journal Entries</h3>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {report.journals.map((journal, idx) => (
            <div
              key={idx}
              className="border rounded-md p-4 bg-gray-50 shadow-sm"
            >
              <p>
                <strong>Moods:</strong> {journal.moods.join(", ")} <br />
                <strong>Text:</strong> {journal.text} <br />
                <strong>Predicted Emotion:</strong> {journal.predictedEmotion} <br />
                <strong>Energy Class:</strong> {journal.energyClass} <br />
                <strong>Thought Class:</strong> {journal.thoughtClass} <br />
                <strong>Social Class:</strong> {journal.socialClass} <br />
                <strong>Self Talk Class:</strong> {journal.selfTalkClass} <br />
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default JournalReport;
