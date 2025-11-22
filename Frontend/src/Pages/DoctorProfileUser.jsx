import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../utils/config';
import { FaUserMd, FaEnvelope, FaPhone, FaFilePdf } from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';
import Header from '../Components/Header';

const DoctorProfile = () => {
  const { id } = useParams(); // doctor ID from URL
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchDoctorDetails = async () => {
      try {
        const res = await axios.get(`${BACKEND_BASE_URL}/api/user-doctor/doctor-details/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDoctor(res.data.doctor); 
        console.log("dec details", res);
      } catch (err) {
        console.error('Error fetching doctor:', err);
        setDoctor(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctorDetails();
  }, [id]);

  if (loading) {
    return <p className="text-center text-gray-500 mt-6">Loading doctor profile...</p>;
  }

  if (!doctor) {
    return <p className="text-center text-red-600 mt-6">Doctor not found or an error occurred.</p>;
  }

  const { userId, name, email, speciality, phoneNumber, cv, isAdminVerified, servicesOffered } = doctor;

  return (
    <div > 
    <Header   />
      <div className=' pt-32'> 
    <div className="max-w-3xl mx-auto p-8 sm:p-8 bg-white shadow-md rounded-xl border ">
      <div className="flex items-center gap-5  mb-4">
        <FaUserMd className="text-5xl text-blue-600" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            {userId?.name || name}
            {isAdminVerified && <MdVerified className="text-green-500" title="Admin Verified" />}
          </h1>
          <p className="text-xl text-gray-600">{speciality}</p>
        </div>
      </div>

      {/* Contact Info */}
      <div className="space-y-2 mb-4 text-xl sm:text-xl">
        <p className="flex items-center gap-2 text-gray-700">
          <FaEnvelope className="text-gray-500" /> {email}
        </p>
        <p className="flex items-center gap-2 text-gray-700">
          <FaPhone className="text-gray-500" /> {phoneNumber}
        </p>
        {cv && (
          <a
            href={cv}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-2xl gap-2 text-blue-600 hover:underline"
          >
            <FaFilePdf className="text-red-600" />
            View CV
          </a>
        )}
      </div>

      {/* Services Offered */}
      <div>
        <h2 className="text-2xl font-semibold mb-2 text-gray-800">Services Offered:</h2>
        {servicesOffered?.length > 0 ? (
          <ul className="space-y-2">
            {servicesOffered.map((service) => (
              <li
                key={service._id}
                className="p-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm"
              >
                <h3 className="font-semibold text-xl text-gray-700">{service.title}</h3>
                <p className="text-lg text-gray-600">{service.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-lg text-gray-500">No services listed.</p>
        )}
      </div>
    </div>
          </div>
          </div>

  );
};

export default DoctorProfile;
