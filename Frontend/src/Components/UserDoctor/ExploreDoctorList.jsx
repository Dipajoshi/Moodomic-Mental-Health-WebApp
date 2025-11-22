import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DoctorCard from './DoctorCard';
import { BACKEND_BASE_URL } from '../../utils/config';

const ExploreDoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchDoctors();
  }, [page]);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${BACKEND_BASE_URL}/api/user-doctor/explore-doctors?page=${page}&limit=9`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setDoctors(res.data.doctors);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error('Error fetching doctors:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (userId) => {
    try {
      await axios.post(
        `${BACKEND_BASE_URL}/api/user-doctor/subscribe/${userId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert('Subscription request sent!');
      setDoctors((prev) => prev.filter((doc) => doc.userId?._id !== userId));
    } catch (err) {
      console.error('Subscribe error:', err);
      alert('Error subscribing to doctor');
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <p className="text-gray-500 text-sm md:text-xl">
          Browse verified professionals and find the support you need to improve your mental well-being.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-blue-500 font-medium">Loading doctors...</div>
      ) : doctors.length === 0 ? (
        <div className="text-center text-gray-600 py-20">No doctors found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
          {doctors.map((doctor) => {
            const id = doctor._id || doctor.userId?._id;
            return (
              <DoctorCard
                key={id}
                doctor={doctor}
                onSubscribe={handleSubscribe}
                buttonText="Subscribe"
                buttonColor="blue"
                clickToProfile={true} // 👈 Add this line
              />

            );
          })}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center items-center gap-6 mt-10">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
          className="px-5 py-2 text-sm font-medium rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
        >
          Previous
        </button>
        <span className="font-medium text-gray-700">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
          className="px-5 py-2 text-sm font-medium rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ExploreDoctorList;
