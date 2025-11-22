import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';
import DoctorHeader from '../../Components/Doctor/DoctorHeader';

function PatientRequest() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await axios.get(`${BACKEND_BASE_URL}/api/user-doctor/my-subscriptions`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setRequests(response.data);
      } catch (error) {
        console.error('Error fetching patient requests:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const handleDecision = async (userId, status) => {
    try {
      const response = await axios.patch(
        `${BACKEND_BASE_URL}/api/user-doctor/verify-subscription/${userId}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(response.data.message);

      setRequests((prev) => prev.filter((req) => req.user._id !== userId));
    } catch (error) {
      console.error(`Error while ${status} subscription:`, error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DoctorHeader />
      <div className="max-w-7xl mx-auto px-4 pt-28 pb-10">
        <h2 className="text-4xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          📥 Patient Subscription Requests
        </h2>

        {loading ? (
          <div className="text-gray-600 text-center">Loading...</div>
        ) : requests.length === 0 ? (
          <div className="text-center text-gray-500">No pending requests at the moment.</div>
        ) : (
          <div className="grid gap-5">
            {requests.map((req) => (
              <div
                key={req._id}
                className="flex items-center justify-between bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={req.user.profilePicture}
                    alt={req.user.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-gray-300"
                  />
                  <div>
                    <p className="text-2xl font-semibold text-gray-800">{req.user.name}</p>
                    <p className="text-lg text-gray-500">{req.user.email}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleDecision(req.user._id, 'accepted')}
                    className="bg-green-500 text-xl hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition"
                  >
                    ✅ Accept
                  </button>
                  <button
                    onClick={() => handleDecision(req.user._id, 'rejected')}
                    className="bg-red-500 text-xl hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition"
                  >
                    ❌ Reject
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

export default PatientRequest;
