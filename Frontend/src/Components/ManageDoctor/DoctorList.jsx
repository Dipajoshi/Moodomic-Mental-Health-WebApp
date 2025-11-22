import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { BACKEND_BASE_URL } from '../../utils/config';

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteMode, setDeleteMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${BACKEND_BASE_URL}/api/admin/doctors`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDoctors(response.data || []);
    } catch (err) {
      setError('Failed to fetch doctor list.');
    } finally {
      setLoading(false);
    }
  };

  const handleView = (id) => {
    navigate(`/admin/doctors/${id}`);
  };

  const handleDeleteDoctor = async (id) => {
    if (!window.confirm('Are you sure you want to delete this doctor?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${BACKEND_BASE_URL}/api/admin/doctors/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDoctors((prev) => prev.filter((d) => d._id !== id));
    } catch (err) {
      alert('Failed to delete doctor.');
    }
  };

  const handleDeleteSelected = async () => {
    if (!window.confirm('Are you sure you want to delete selected doctors?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${BACKEND_BASE_URL}/api/admin/doctors/delete-many`,
        { ids: selectedIds },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setDoctors((prev) => prev.filter((d) => !selectedIds.includes(d._id)));
      setSelectedIds([]);
      setDeleteMode(false);
    } catch (err) {
      alert('Bulk deletion failed.');
    }
  };

  const handleVerifyDoctor = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(`${BACKEND_BASE_URL}/api/admin/doctors/verify/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchDoctors(); // refresh list
    } catch (err) {
      alert(err?.response?.data?.message || 'Verification failed.');
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="text-red-500 p-4">{error}</div>;

  return (
    <div className="p-4 overflow-x-auto">
      <div className="flex justify-end mb-3 space-x-2">
        {!deleteMode ? (
          <button
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
            onClick={() => setDeleteMode(true)}
          >
            Delete Several
          </button>
        ) : (
          <>
            <button
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              onClick={() => {
                setDeleteMode(false);
                setSelectedIds([]);
              }}
            >
              Cancel
            </button>
            <button
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              onClick={handleDeleteSelected}
              disabled={selectedIds.length === 0}
            >
              Delete Selected
            </button>
          </>
        )}
      </div>

      <table className="min-w-full bg-white border border-gray-300 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            {deleteMode && <th className="py-2 px-4 border-b">Select</th>}
            <th className="py-2 px-4 border-b">#</th>
            <th className="py-2 px-4 border-b">Profile</th>
            <th className="py-2 px-4 border-b">Name</th>
            <th className="py-2 px-4 border-b">Email</th>
            <th className="py-2 px-4 border-b">Email Verified</th>
            <th className="py-2 px-4 border-b">Admin Verified</th>
            <th className="py-2 px-4 border-b">Created At</th>
            <th className="py-2 px-4 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doctor, index) => (
            <tr key={doctor._id} className="text-center">
              {deleteMode && (
                <td className="py-2 px-4 border-b">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(doctor._id)}
                    onChange={() => toggleSelect(doctor._id)}
                  />
                </td>
              )}
              <td className="py-2 px-4 border-b">{index + 1}</td>
              <td className="py-2 px-4 border-b">
                <img
                  src={doctor.profilePicture || '/default-avatar.png'}
                  alt="Profile"
                  className="w-10 h-10 rounded-full mx-auto"
                />
              </td>
              <td className="py-2 px-4 border-b">{doctor.name}</td>
              <td className="py-2 px-4 border-b">{doctor.email}</td>
              <td className="py-2 px-4 border-b">
                {doctor.isEmailVerified ? 'Yes' : 'No'}
              </td>
              <td className="py-2 px-4 border-b">
                {doctor.isAdminVerified ? (
                  'Yes'
                ) : doctor.isEmailVerified ? (
                  <button
                    onClick={() => handleVerifyDoctor(doctor._id)}
                    className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                  >
                    Verify
                  </button>
                ) : (
                  'No'
                )}
              </td>
              <td className="py-2 px-4 border-b">
                {new Date(doctor.createdAt).toLocaleDateString()}
              </td>
              <td className="py-2 px-4 border-b space-x-2">
                <button
                  onClick={() => handleView(doctor._id)}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                  View
                </button>
                <button
                  onClick={() => handleDeleteDoctor(doctor._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {doctors.length === 0 && (
        <div className="text-center text-gray-500 mt-6">No doctors found.</div>
      )}
    </div>
  );
};

export default DoctorList;
