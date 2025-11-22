import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';
import { useNavigate } from 'react-router-dom';

const PendingDoctors = () => {
  const [pendingDoctors, setPendingDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const fetchPendingDoctors = async () => {
    try {
      const res = await axios.get(
        `${BACKEND_BASE_URL}/api/user-doctor/pending-doctors`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const filtered = res.data.filter(
        (doc) => doc !== null && (doc._id || doc.userId?._id)
      );
      setPendingDoctors(filtered);
      console.log("pending", res);
    } catch (err) {
      alert('Error fetching pending doctors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingDoctors();
  }, []);

  const handleCancel = async (id) => {
    try {
      await axios.delete(
        `${BACKEND_BASE_URL}/api/user-doctor/cancel-request/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setPendingDoctors((prev) =>
        prev.filter((doc) => doc && (doc._id || doc.userId?._id) !== id)
      );
      alert('Pending request cancelled');
    } catch (err) {
      alert('Failed to cancel request');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-gray-500 text-lg">Loading pending requests...</p>
      </div>
    );
  }

  return (
    <div className="my-8 px-4 sm:px-6 md:px-12 max-w-[100rem] mx-auto">
      <div className="bg-white shadow-2xl rounded-xl p-5 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6 border-b border-gray-300 pb-3">
          Pending Doctor Requests
        </h2>

        {pendingDoctors.length > 0 ? (
          <div
            className={`divide-y divide-gray-300 ${pendingDoctors.length > 4
              ? 'max-h-[320px] overflow-y-auto'
              : ''
              }`}
          >
            {pendingDoctors.map((doctor) => {
              const id = doctor._id || doctor.userId?._id;
              const name = doctor.name || doctor.userId?.name || 'Unnamed';
              const email = doctor.email || doctor.userId?.email || 'No email';
              const image = doctor.profilePicture || doctor.userId?.profilePicture;

              return (
                <div
                  key={id}
                  className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-between py-4 gap-4 cursor-pointer hover:bg-gray-100 px-2 rounded-lg transition"
                >
                  {/* Doctor Info Section */}
                  <div
                    onClick={() => navigate(`/doctor-details/${id}`)}
                    className="flex items-center gap-4 w-full sm:w-auto"
                  >
                    <img
                      src={image || '/default-avatar.png'}
                      alt={name}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-4 border-blue-300"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {name}
                      </h3>
                      <p className="text-sm text-gray-600">{email}</p>
                    </div>
                  </div>

                  {/* Cancel Button */}
                  <button
                    onClick={() => handleCancel(id)}
                    className="flex items-center justify-center gap-2 bg-red-100 hover:bg-red-200 text-red-600 px-4 py-2 rounded-full transition text-sm font-medium shadow-inner border border-red-300 w-full sm:w-auto"
                  >
                    <span className="text-lg font-bold">✖</span>
                    <span>Cancel Request</span>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-16 text-lg">
            No pending doctor requests.
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingDoctors;
