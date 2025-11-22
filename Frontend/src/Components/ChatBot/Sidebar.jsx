import { useState } from "react";
import { Smile, Frown, Angry, Meh, AlertTriangle, PhoneCall } from "lucide-react";

export default function Sidebar({ mood, setMood, clearChat }) {
  const moods = [
    { label: "😊 Okay", value: "Okay" },
    { label: "😔 Sad", value: "Sad" },
    { label: "😡 Angry", value: "Angry" },
    { label: "😌 Calm", value: "Calm" },
    { label: "😕 Anxious", value: "Anxious" },
  ];

  return (
    <aside className="w-full md:w-72 bg-gradient-to-b from-white to-gray-50 p-6 shadow-xl rounded-2xl space-y-8">
      {/* Tip of the Day */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2 text-blue-600">
          💡 Tip of the Day
        </h1>
        <p className="text-sm text-gray-500 mt-2 italic">
          “Take a deep breath. You’re doing better than you think.”
        </p>
      </div>

      {/* Mood Selector */}
      <div className="space-y-3">
        <label htmlFor="mood" className="block text-gray-700 font-semibold">
          How are you feeling today?
        </label>
        <select
          id="mood"
          className="w-full border-2 border-gray-200 rounded-lg px-4 py-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        >
          {moods.map((m, idx) => (
            <option key={idx} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        <button
          onClick={clearChat}
          className="w-full bg-red-100 text-red-600 font-medium py-2 rounded-lg hover:bg-red-200 transition"
        >
          🗑️ Clear Chat
        </button>
      </div>

      {/* Emergency Resources */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold flex items-center gap-2 text-red-500">
          <AlertTriangle className="w-5 h-5" />
          Emergency Resources
        </h2>
        <ul className="text-sm text-gray-700 space-y-2">
          <li className="flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-gray-500" />
            Helpline (Nepal): <span className="font-medium">1660-01-500-05</span>
          </li>
          <li className="flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-gray-500" />
            Suicide Lifeline: <span className="font-medium">1-800-273-TALK</span>
          </li>
          <li className="flex items-center gap-2">
            <a
              href="https://www.findatherapist.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline hover:text-blue-600"
            >
              🌐 Find a Therapist
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
