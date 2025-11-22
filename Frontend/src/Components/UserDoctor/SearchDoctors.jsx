import React, { useState } from 'react';
import SearchByName from './SearchByName';
import SearchBySpecialization from './SearchBySpecialization';
import ExploreDoctorList from './ExploreDoctorList';
import DoctorCard from './DoctorCard';

const SearchDoctors = () => {
  const [showExplore, setShowExplore] = useState(false);
  const [searchResults, setSearchResults] = useState([]);

  const toggleExplore = () => {
    setShowExplore(!showExplore);
  };

  return (
    <div className="w-full px-6 py-10 bg-gray-50 min-h-screen">
      {/* 📌 Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-800 mb-2">Find Your Ideal Doctor</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Search by name or specialization to find a doctor who suits your needs. You can also browse our recommended list.
        </p>
      </div>

      {/* 🔍 Search Inputs */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8">
        <SearchByName onSearchResults={setSearchResults} />
        <SearchBySpecialization onSearchResults={setSearchResults} />
      </div>

      {/* 🔎 Search Results */}
      {searchResults.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xl font-semibold text-blue-700 mb-4">Search Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((doctor) => (
              <DoctorCard
                key={doctor._id}
                doctor={doctor}
                clickToProfile={true} // ✅ makes the card navigable to doctor-details
              />
            ))}
          </div>
        </div>
      )}

      {/* 🔘 Toggle Explore Section */}
      <div className="text-center">
        <button
          onClick={toggleExplore}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg shadow transition font-medium"
        >
          {showExplore ? 'Hide List' : 'Explore More Doctors'}
        </button>
      </div>

      {/* 🌐 Explore Doctor List */}
      {showExplore && <ExploreDoctorList />}
    </div>
  );
};

export default SearchDoctors;
