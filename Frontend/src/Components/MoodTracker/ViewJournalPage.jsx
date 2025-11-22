import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';
import Header from '../Header';

const moodToEmoji = {
  Happy: '😊',
  Sad: '😢',
  Angry: '😠',
  Anxious: '😨',
  Tired: '😴',
};

const formatDateTime = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleString(); 
};

const ViewJournal = () => {
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJournals = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${BACKEND_BASE_URL}/api/journals`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJournals(res.data || []);
      console.log("response of journal", res);
    } catch (err) {
      console.error('Error fetching journals:', err);
      setError('Failed to load journal entries.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  return (
    <div>
      <Header/>
    <div className="bg-[#F3FAFD] pt-24 p-10 mx-auto rounded-xl shadow-md max-w-5xl">
      <h2 className="text-4xl font-bold text-center text-[#24305E] mb-10">📘 Your Mood Journals</h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading journals...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : journals.length === 0 ? (
        <p className="text-center text-gray-500">No journals available yet.</p>
      ) : (
        <div className="space-y-6">
          {journals.map((entry) => (
            <div
              key={entry._id}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-2xl">
                  {entry.moods.map((m) => moodToEmoji[m] || m).join(' ')}
                </div>
                <div className="text-sm text-gray-500">
                  {formatDateTime(entry.createdAt || entry.timestamp)}
                </div>
              </div>
              <p className="text-lg text-gray-800 whitespace-pre-line">{entry.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
    </div>
  );
};

export default ViewJournal;
