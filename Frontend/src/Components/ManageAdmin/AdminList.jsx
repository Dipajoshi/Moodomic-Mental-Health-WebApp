import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';

const AdminList = () => {
  const [admins, setAdmins] = useState([]);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const currentAdmin = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${BACKEND_BASE_URL}/api/admin/admins`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAdmins(res.data);
    } catch (err) {
      console.error('Error fetching admins:', err);
      setError('Failed to fetch admin users.');
    }
  };

  const handleDelete = async (adminId) => {
    if (currentAdmin?.id === adminId) {
      alert("You cannot delete yourself.");
      return;
    }

    if (window.confirm('Are you sure you want to delete this admin?')) {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.delete(`${BACKEND_BASE_URL}/api/admin/admins/${adminId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setAdmins(prevAdmins => prevAdmins.filter(admin => admin._id !== adminId));
        alert(res.data.message);
      } catch (err) {
        console.error('Error deleting admin:', err);
        alert('Error deleting admin');
      }
    }
  };

  const handleView = (adminId) => {
    console.log(`View admin with id: ${adminId}`);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${BACKEND_BASE_URL}/api/auth/register-admin`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert('Admin registered successfully!');
      setFormData({ name: '', email: '', password: '' });
      setShowForm(false);
      fetchAdmins();
    } catch (err) {
      console.error('Error registering admin:', err);
      alert('Failed to register admin.');
    }
  };

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div className='overflow-x-auto p-4 w-full'>
      <h2 className="text-xl font-bold mb-4">Admin List</h2>
      <table className='min-w-full bg-white border border-gray-200'>
        <thead>
          <tr className='bg-gray-100'>
            <th className='py-2 px-4 border-b'>#</th>
            <th className='py-2 px-4 border-b'>Name</th>
            <th className='py-2 px-4 border-b'>Email</th>
            <th className='py-2 px-4 border-b'>Verified</th>
            <th className='py-2 px-4 border-b'>Created At</th>
            <th className='py-2 px-4 border-b'>Actions</th>
          </tr>
        </thead>
        <tbody>
          {admins.map((admin, index) => {
            const isCurrentAdmin = currentAdmin?.id === admin._id;
            return (
              <tr
                key={admin._id}
                className={`text-center ${isCurrentAdmin ? 'bg-yellow-100 font-semibold' : ''}`}
              >
                <td className='py-2 px-4 border-b'>{index + 1}</td>

                <td className='py-2 px-4 border-b'>
                  {admin.name} {isCurrentAdmin && <span className="text-blue-500 text-sm">(You)</span>}
                </td>
                <td className='py-2 px-4 border-b'>{admin.email}</td>
                <td className='py-2 px-4 border-b'>
                  {admin.isVerified ? (
                    <span className='text-green-500'>Yes</span>
                  ) : (
                    <span className='text-red-500'>No</span>
                  )}
                </td>
                <td className='py-2 px-4 border-b'>{new Date(admin.createdAt).toLocaleString()}</td>
                <td className='py-2 px-4 border-b space-x-2'>
                  <button
                    onClick={() => handleView(admin._id)}
                    className='bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded'
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleDelete(admin._id)}
                    className={`px-3 py-1 rounded text-white ${
                      isCurrentAdmin
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-red-500 hover:bg-red-600'
                    }`}
                    disabled={isCurrentAdmin}
                    title={isCurrentAdmin ? "You can't delete yourself" : "Delete admin"}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {admins.length === 0 && (
        <div className="text-center text-gray-500 mt-6">No admin users found.</div>
      )}

      {/* Add Admin Button and Form */}
      <div className="mt-8">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {showForm ? 'Cancel' : 'Add Admin'}
        </button>

        {showForm && (
          <form onSubmit={handleFormSubmit} className="mt-4 max-w-md space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleFormChange}
              required
              className="border p-2 w-full"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleFormChange}
              required
              className="border p-2 w-full"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleFormChange}
              required
              className="border p-2 w-full"
            />
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Register Admin
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminList;
