import React, { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_BASE_URL } from "../../utils/config";
import { FaUserMd, FaCheckCircle, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import DoctorHeader from '../../Components/Doctor/DoctorHeader';

const DoctorProfile = () => {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCV, setShowCV] = useState(false);

  useEffect(() => {
    const fetchDoctorProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("No authentication token found.");
          setLoading(false);
          return;
        }

        const res = await axios.get(`${BACKEND_BASE_URL}/api/doctors/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setDoctor(res.data);
        console.log("profile", res);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch doctor profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctorProfile();
  }, []);

  const getFileUrl = (filePath) => {
    if (!filePath) return "";
    return filePath.startsWith("http") ? filePath : `${BACKEND_BASE_URL}/${filePath}`;
  };

  if (loading) {
    return <div className="p-6 text-center">Loading profile...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">{error}</div>;
  }

  return (
    <div>
      <DoctorHeader />
      <div className="pt-20"></div>
      <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl">
        
        {/* Header Section */}
        <div className="flex items-center gap-6 border-b pb-4">
          {doctor.profilePicture ? (
            <img
              src={getFileUrl(doctor.profilePicture)}
              alt="Doctor"
              className="w-24 h-24 rounded-full object-cover border"
            />
          ) : (
            <div className="w-24 h-24 flex items-center justify-center rounded-full bg-gray-200 border">
              <FaUserMd size={40} className="text-gray-500" />
            </div>
          )}

          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              {doctor.name}
              {doctor.isAdminVerified && (
                <FaCheckCircle className="text-green-500" title="Verified" />
              )}
            </h1>
            <p className="text-gray-600">{doctor.speciality}</p>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-4 space-y-3">
          <p className="flex items-center gap-2">
            <FaEnvelope className="text-gray-500" /> {doctor.email}
          </p>
          <p className="flex items-center gap-2">
            <FaPhoneAlt className="text-gray-500" /> {doctor.phoneNumber}
          </p>

          {doctor.bio && (
            <div>
              <h2 className="font-semibold">Bio</h2>
              <p className="text-gray-700">{doctor.bio}</p>
            </div>
          )}

          {doctor.servicesOffered?.length > 0 && (
            <div>
              <h2 className="font-semibold">Services Offered</h2>
              <ul className="list-disc ml-5 text-gray-700">
                {doctor.servicesOffered.map((service) => (
                  <li key={service._id}>
                    <span className="font-medium">{service.title}</span>
                    {service.description && (
                      <span className="text-gray-600"> — {service.description}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* CV Section */}
        {doctor.cv && (
          <div className="mt-6">
            <button
              onClick={() => setShowCV(!showCV)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {showCV ? "Hide CV" : "View CV"}
            </button>

            {showCV && (
              <div className="mt-4 border rounded-lg overflow-hidden h-[500px]">
                <iframe
                  src={`https://docs.google.com/gview?url=${encodeURIComponent(getFileUrl(doctor.cv))}&embedded=true`}
                  title="Doctor CV Preview"
                  className="w-full h-full"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorProfile;
