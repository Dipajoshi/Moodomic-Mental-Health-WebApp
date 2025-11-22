import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';
import { useNavigate } from 'react-router-dom';
import DoctorHeader from '../../Components/Doctor/DoctorHeader';

function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get(`${BACKEND_BASE_URL}/api/user-doctor/my-patients`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPatients(response.data);
      } catch (error) {
        console.error('Error fetching patients:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  const handleRemove = async (userId) => {
    const confirm = window.confirm("Are you sure you want to remove this patient?");
    if (!confirm) return;

    try {
      await axios.delete(`${BACKEND_BASE_URL}/api/user-doctor/remove-patient/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPatients(prev => prev.filter(p => p.user._id !== userId));
    } catch (error) {
      console.error('Error removing patient:', error);
    }
  };

  const handleChat = (userId) => {
    navigate(`/doctor/chat/${userId}`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <DoctorHeader />
      <div className="pt-28 px-6 max-w-[90rem] mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-10">👥 My Patients</h2>

        {loading ? (
          <div className="text-center text-gray-500 text-lg">Loading...</div>
        ) : patients.length === 0 ? (
          <p className="text-center text-gray-500 text-xl">You have no accepted patients yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
            {patients.map(({ _id, user }) => (
              <div
                key={_id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 flex flex-col justify-between"
              >
                <div className="flex flex-col items-center text-center">
                  <img
                    src={user.profilePicture}
                    alt={user.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-blue-100 mb-4"
                  />
                  <h3 className="text-2xl font-semibold text-gray-800">{user.name}</h3>
                  <p className="text-gray-500 text-base mt-1">{user.email}</p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 mt-6">
                  <button
                    onClick={() => navigate(`/doctor/patient-details/${user._id}`)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-base font-medium transition"
                  >
                    View
                  </button>

                  <button
                    onClick={() => handleChat(user._id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-base font-medium transition"
                  >
                    Message
                  </button>

                  <button
                    onClick={() => handleRemove(user._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg text-base font-medium transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientList;
