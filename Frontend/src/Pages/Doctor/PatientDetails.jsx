import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';
import DoctorHeader from '../../Components/Doctor/DoctorHeader';
import { MdEmail, MdPhone, MdCalendarToday } from 'react-icons/md';
import { FaNotesMedical, FaSmile, FaBook, FaTags, FaUserCircle } from 'react-icons/fa';

function PatientDetails() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [moods, setMoods] = useState([]);
  const [journals, setJournals] = useState([]);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        const response = await axios.get(`${BACKEND_BASE_URL}/api/doctors/users/${userId}/history`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const { user, moods, journals } = response.data;
        setPatient({
          ...user,
          fullName: user.name,
          dateJoined: user.createdAt || new Date(),
        });
        setMoods(moods || []);
        setJournals(journals || []);
      } catch (err) {
        console.error('Error fetching patient data:', err);
        setError('Access denied or patient not found.');
      }
    };

    fetchPatientData();
  }, [userId]);

  if (error) {
    return (
      <>
        <DoctorHeader />
        <div className="p-6 text-red-600 text-center">{error}</div>
      </>
    );
  }

  if (!patient) {
    return (
      <>
        <DoctorHeader />
        <div className="p-6 text-center">Loading patient details...</div>
      </>
    );
  }

  return (
    <>
      <DoctorHeader />
      <div className="min-h-screen bg-gray-100 py-10 pt-24 px-4 md:px-8">
        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-6 md:p-10 space-y-8">
          
          {/* AI Report Button */}
          <div className="flex justify-end">
            <button
              onClick={() => navigate(`/patients/${userId}/ai-report`)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
            >
              AI Report
            </button>
          </div>

          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <img
              src={patient.profilePicture || 'https://via.placeholder.com/150'}
              alt={patient.fullName}
              className="w-24 h-24 rounded-full object-cover border-2 border-indigo-500"
            />
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{patient.fullName}</h2>
              <p className="flex items-center justify-center md:justify-start text-gray-500 mt-1">
                <MdEmail className="mr-2" /> {patient.email}
              </p>
            </div>
          </div>

          {/* Basic Info */}
          <div>
            <h3 className="text-lg font-semibold text-indigo-600 mb-4">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              <Info label="Contact Number" value={patient.contactNumber || 'N/A'} icon={<MdPhone />} />
              <Info
                label="Date Joined"
                value={new Date(patient.dateJoined).toLocaleDateString()}
                icon={<MdCalendarToday />}
              />
              <Info label="Total Mood Entries" value={moods.length} icon={<FaSmile />} />
              <Info label="Mood Goals" value={patient.moodGoals || 'Not specified'} icon={<FaNotesMedical />} />
              <Info
                label="Allow Journal Access"
                value={patient.allowDoctorViewJournal ? 'Yes' : 'No'}
                icon={<FaBook />}
              />
              <Info
                label="Allow Recommendations"
                value={patient.allowDoctorRecommendations ? 'Yes' : 'No'}
                icon={<FaSmile />}
              />
            </div>
          </div>

          {/* Health Info */}
          <div>
            <h3 className="text-lg font-semibold text-indigo-600 mb-4">Health Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              <Info label="Diseases" value={formatArray(patient.diseases)} icon={<FaNotesMedical />} />
              <Info label="Medications" value={formatArray(patient.medications)} icon={<FaNotesMedical />} />
            </div>
          </div>

          {/* Preferences */}
          <div>
            <h3 className="text-lg font-semibold text-indigo-600 mb-4">Preferences & Interests</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              <Info label="Favorite Things" value={formatArray(patient.favoriteThings)} icon={<FaSmile />} />
              <Info label="Interests" value={formatArray(patient.interests)} icon={<FaBook />} />
              <Info label="Vibe Tags" value={formatArray(patient.vibeTags)} icon={<FaTags />} />
            </div>
          </div>

          {/* Mood History */}
          <div>
            <h3 className="text-lg font-semibold text-indigo-600 mb-4">Mood History</h3>
            {moods.length === 0 ? (
              <p className="text-gray-500">No mood entries found.</p>
            ) : (
              <div className="space-y-4">
                {moods.map((mood) => (
                  <div
                    key={mood._id}
                    className="bg-gray-50 p-4 rounded-lg shadow border border-gray-200"
                  >
                    <p><strong>Date:</strong> {new Date(mood.timestamp).toLocaleString()}</p>
                    <p><strong>Primary Mood:</strong> {mood.primaryMood}</p>
                    <p><strong>Sub Mood:</strong> {mood.subMood || 'N/A'}</p>
                    <p><strong>Intensity:</strong> {mood.intensity}</p>
                    <p><strong>Description:</strong> {mood.description || 'No description'}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Journal History */}
          <div>
            <h3 className="text-lg font-semibold text-indigo-600 mb-4">Journal History</h3>
            {journals.length === 0 ? (
              <p className="text-gray-500">No journal entries found.</p>
            ) : (
              <div className="space-y-4">
                {journals.map((journal) => (
                  <div
                    key={journal._id}
                    className="bg-gray-50 p-4 rounded-lg shadow border border-gray-200"
                  >
                    <p className="text-sm text-gray-500 mb-2">
                      {new Date(journal.timestamp || journal.createdAt).toLocaleString()}
                    </p>
                    <p className="whitespace-pre-line">{journal.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const Info = ({ label, value, icon }) => (
  <div className="flex items-start gap-3">
    <div className="text-indigo-600 text-lg mt-1">{icon || <FaUserCircle />}</div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium text-gray-800">{value}</p>
    </div>
  </div>
);

const formatArray = (arr) => (arr?.length ? arr.join(', ') : 'None');

export default PatientDetails;
