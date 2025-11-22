import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [multiDeleteMode, setMultiDeleteMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${BACKEND_BASE_URL}/api/admin/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUsers(res.data);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Failed to fetch users');
    }
  };

  const handleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = async () => {
    if (!window.confirm('Delete selected users?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${BACKEND_BASE_URL}/api/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { ids: selectedIds },
      });
      setUsers((prev) => prev.filter((user) => !selectedIds.includes(user._id)));
      setSelectedIds([]);
      setMultiDeleteMode(false);
    } catch (err) {
      console.error('Error deleting users:', err);
    }
  };

  const handleDeleteSingle = async (id) => {
    if (!window.confirm('Delete this user?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${BACKEND_BASE_URL}/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers((prev) => prev.filter((user) => user._id !== id));
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };


  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className='p-4'>
      <div className='flex justify-end mb-2'>
        {multiDeleteMode ? (
          <button
            onClick={() => {
              setMultiDeleteMode(false);
              setSelectedIds([]);
            }}
            className='bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded'
          >
            Cancel
          </button>
        ) : (
          <button
            onClick={() => setMultiDeleteMode(true)}
            className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded'
          >
            Delete Several
          </button>
        )}
      </div>

      {multiDeleteMode && selectedIds.length > 0 && (
        <div className='flex justify-end mb-2'>
          <button
            onClick={handleDeleteSelected}
            className='bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded'
          >
            Delete Selected ({selectedIds.length})
          </button>
        </div>
      )}

      <div className='overflow-x-auto'>
        <table className='min-w-full bg-white border border-gray-300 rounded-lg'>
          <thead className='bg-gray-100'>
            <tr>
              {multiDeleteMode && <th className='py-2 px-4 border-b'></th>}
              <th className='py-2 px-4 border-b'>#</th>
              <th className='py-2 px-4 border-b'>Profile</th>
              <th className='py-2 px-4 border-b'>Name</th>
              <th className='py-2 px-4 border-b'>Email</th>
              <th className='py-2 px-4 border-b'>Created At</th>
              <th className='py-2 px-4 border-b'>Verified</th>
              <th className='py-2 px-4 border-b'>Updated At</th>
              <th className='py-2 px-4 border-b'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user._id} className='text-center'>
                {multiDeleteMode && (
                  <td className='py-2 px-4 border-b'>
                    <input
                      type='checkbox'
                      checked={selectedIds.includes(user._id)}
                      onChange={() => handleSelect(user._id)}
                    />
                  </td>
                )}
                <td className='py-2 px-4 border-b'>{index + 1}</td>
                <td className='py-2 px-4 border-b'>
                  {user.profilePicture ? (
                    <img
                      src={user.profilePicture}
                      alt='Profile'
                      className='w-10 h-10 rounded-full mx-auto'
                    />
                  ) : (
                    <div className='w-10 h-10 rounded-full bg-gray-300 mx-auto'></div>
                  )}
                </td>
                <td className='py-2 px-4 border-b'>{user.name}</td>
                <td className='py-2 px-4 border-b'>{user.email}</td>
                <td className='py-2 px-4 border-b'>
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className='py-2 px-4 border-b'>
                  {user.isVerified ? (
                    <span className='text-green-500 font-medium'>Yes</span>
                  ) : (
                    <span className='text-red-500 font-medium'>No</span>
                  )}
                </td>
                <td className='py-2 px-4 border-b'>
                  {new Date(user.updatedAt).toLocaleDateString()}
                </td>
                <td className='py-2 px-4 border-b space-x-2'>
                  <Link
                    to={`/admin/users/${user._id}`}
                    className='bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded inline-block'
                  >
                    View
                  </Link>
                  <button
                    onClick={() => handleDeleteSingle(user._id)}
                    className='bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded'
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <div className="text-center text-gray-500 mt-6">No users found.</div>
        )}
      </div>
    </div>
  );
};

export default UserList;
