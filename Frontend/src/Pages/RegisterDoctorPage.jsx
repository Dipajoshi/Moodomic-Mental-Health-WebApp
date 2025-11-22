import React, { useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../utils/config';
import DoctorIllustration from '../assets/register-illustration.svg';

const DoctorRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    speciality: '', 
    phoneNumber: '',
    bio: '',
  });
  const [profilePicture, setProfilePicture] = useState(null);
  const [cv, setCv] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === 'profilePicture') setProfilePicture(files[0]);
    if (name === 'cv') setCv(files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!profilePicture || !cv) {
      return setMessage('Profile picture and CV are required.');
    }

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });
    data.append('profilePicture', profilePicture);
    data.append('cv', cv);

    try {
      setLoading(true); 
      
      const res = await axios.post(`${BACKEND_BASE_URL}/api/auth/register-doctor`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage(res.data.message);
      console.log(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row justify-center items-center bg-gray-50">
      {/* Form on the left */}
      <div className="w-full md:w-1/2 bg-white px-8 py-12 rounded-lg shadow-md max-w-lg">
        <h2 className="text-4xl font-bold text-[#24305E] mb-4">Register as Doctor 🩺</h2>
        <p className="text-gray-600 mb-6">Join our platform to start helping patients today.</p>

        {message && <p className="mb-4 text-blue-600">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
            required
          />
          <input
            name="speciality"
            placeholder="speciality"
            value={formData.speciality}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
            required
          />
          <input
            name="phoneNumber"
            placeholder="Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
            required
          />
          <textarea
            name="bio"
            placeholder="Bio"
            value={formData.bio}
            onChange={handleChange}
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
            required
          />

          <div>
            <label className="block text-sm text-gray-600 mb-1">Profile Picture</label>
            <input
              type="file"
              name="profilePicture"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">CV (PDF or DOC)</label>
            <input
              type="file"
              name="cv"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="w-full"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg transition ${
              loading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-[#24305E] hover:bg-[#1f2c4e]'
            } text-white flex justify-center items-center gap-2`}
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            )}
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>

      {/* Illustration on the right */}
      <div className="w-full md:w-1/2 flex justify-center p-8">
        <img src={DoctorIllustration} alt="Doctor" className="max-w-xs hidden md:block" />
      </div>
    </div>
  );
};

export default DoctorRegister;
