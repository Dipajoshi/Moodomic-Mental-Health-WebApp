import React, { useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';

const SearchBySpecialization = ({ onSearchResults }) => {
  const [speciality, setSpeciality] = useState('');
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  const handleSearch = async () => {
    if (!speciality) return;
    try {
      setLoading(true);
      const res = await axios.get(
        `${BACKEND_BASE_URL}/api/user-doctor/explore-doctors/search-specialization?speciality=${speciality}&limit=10`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const formattedDoctors = res.data.results.map((doc) => ({
        _id: doc._id,
        userId: doc.userId,
        speciality: doc.userId.speciality || 'N/A',
      }));
      onSearchResults(formattedDoctors);
    } catch {
      alert('Error searching by specialization');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-3 w-full max-w-md">
      <input
        type="text"
        placeholder="Search by Specialization"
        value={speciality}
        onChange={(e) => setSpeciality(e.target.value)}
        className="flex-grow border border-gray-300 px-4 py-2 rounded-lg shadow-sm focus:ring focus:ring-green-200"
      />
      <button
        onClick={handleSearch}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow"
      >
        {loading ? 'Searching...' : 'Search'}
      </button>
    </div>
  );
};

export default SearchBySpecialization;
