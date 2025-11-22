import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../utils/config';
import AdminHeader from '../Components/AdminHeader';
import AdminSidebar from '../Components/AdminSidebar';



const DoctorProfile = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCV, setShowCV] = useState(false); //  state to toggle CV preview

  useEffect(() => {
    fetchDoctor();
  }, [id]);

  const fetchDoctor = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${BACKEND_BASE_URL}/api/admin/doctors/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDoctor(response.data);

    } catch (err) {
      console.error(err);
      setError('Failed to load doctor profile.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="text-red-500 p-4">{error}</div>;
  if (!doctor) return null;

  return (
    <div>
      <AdminHeader />
      <AdminSidebar />
      <div className="space-y-6 pt-[6rem] pl-[18rem] p-8">
        <div className="flex items-center space-x-6 mb-6">
          <img
            src={doctor.profilePicture || '/default-avatar.png'}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
          <div>
            <h2 className="text-2xl font-semibold">{doctor.name}</h2>
            <p className="text-gray-600">{doctor.email}</p>
            <p className="text-gray-500">Role: {doctor.role}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p><strong>Speciality:</strong> {doctor.speciality || 'N/A'}</p>
            <p><strong>Phone:</strong> {doctor.phoneNumber || 'N/A'}</p>
            <p><strong>Email Verified:</strong> {doctor.isEmailVerified ? 'Yes' : 'No'}</p>
            <p><strong>Admin Verified:</strong> {doctor.isAdminVerified ? 'Yes' : 'No'}</p>
          </div>
          <div>
            <p><strong>Bio:</strong> {doctor.bio || 'No bio available'}</p>
            <p><strong>Services Offered:</strong> {doctor.servicesOffered?.join(', ') || 'None'}</p>
            <p><strong>Created At:</strong> {new Date(doctor.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {/* View CV toggle link */}
        <div className="mt-6">
          {doctor.cv && (
            <button
              onClick={() => setShowCV(!showCV)}
              className="text-blue-600 underline"
            >
              {showCV ? 'Hide CV' : 'View CV'}
            </button>
          )}
        </div>

        {/* Embedded PDF shown conditionally */}
        {showCV && doctor.cv && (
          <div className="mt-4 border rounded">
            <iframe
              src={`https://docs.google.com/gview?url=${doctor.cv}&embedded=true`}
              title="Doctor CV"
              className="w-full h-[600px] border rounded"
              
            />

          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorProfile;
