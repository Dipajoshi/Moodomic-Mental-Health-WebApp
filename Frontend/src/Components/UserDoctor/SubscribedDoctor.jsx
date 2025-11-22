import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DoctorCard from './DoctorCard';
import { BACKEND_BASE_URL } from '../../utils/config';
import { FaUserMd } from 'react-icons/fa';

const SubscribedDoctor = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(`${BACKEND_BASE_URL}/api/user-doctor/subscribed-doctor`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDoctors(res.data || []);
        console.log("subssss", res.data);
      } catch (err) {
        setDoctors([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const handleUnsubscribe = async (doctorId) => {
    try {
      await axios.delete(`${BACKEND_BASE_URL}/api/user-doctor/unsubscribe/${doctorId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDoctors(prev => prev.filter(doc => doc._id !== doctorId));
      alert('Unsubscribed successfully');
    } catch (err) {
      alert('Error unsubscribing');
    }
  };

  if (loading) return <p className="text-gray-600 text-center">Loading your subscribed doctors...</p>;

  return (
    <div className="my-6 px-4">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between bg-blue-50 border border-blue-100 p-4 rounded-xl shadow-sm">
        <div className="flex items-center gap-3">
          <FaUserMd className="text-3xl text-blue-700" />
          <h2 className="text-xl sm:text-2xl font-semibold text-blue-800">
            Your Subscribed Doctors
          </h2>
        </div>
        {doctors.length > 0 && (
          <span className="px-3 py-1 text-xs sm:text-sm rounded-full bg-green-100 text-green-700 font-medium shadow-sm">
            {doctors.length} Active {doctors.length === 1 ? 'Subscription' : 'Subscriptions'}
          </span>
        )}
      </div>

      {/* Doctor List or Message */}
      {doctors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {doctors.map((doctor) => (
            <div
              key={doctor._id}
              className="shadow-lg rounded-xl bg-white p-4 sm:p-6 border border-gray-200 transition hover:shadow-xl"
            >
              <DoctorCard
                doctor={doctor}
                showChatOnly={true} // ✅ Only show chat on card click, hide buttons
              />
            </div>
          ))}

        </div>
      ) : (
        <div className="text-center bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-yellow-700 shadow-sm">
          <p className="text-lg font-semibold mb-2">No Active Subscriptions</p>
          <p className="text-sm text-yellow-800">
            You are not currently subscribed to any doctors. Please browse and choose one to connect with.
          </p>
        </div>
      )}
    </div>
  );
};

export default SubscribedDoctor;
