// pages/DoctorMessengerPage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';
import ChatWindow from './ChatWindow';
import DoctorHeader from '../../Components/Doctor/DoctorHeader'

const DoctorMessengerPage = () => {
  const [patients, setPatients] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const { data } = await axios.get(`${BACKEND_BASE_URL}/api/user-doctor/my-patients`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPatients(data);
      } catch (err) {
        console.error('Failed to fetch patients:', err);
      }
    };

    fetchPatients();
  }, []);

  return (
    <div className=''>
      <>
      <DoctorHeader/>
      </>
    <div className="flex h-[90vh] pt-20 shadow-md border rounded overflow-hidden">
      {/* Sidebar */}
      <div className="w-1/3 bg-white border-r overflow-y-auto">
        {patients.map(({ user }) => (
          <div
            key={user._id}
            onClick={() => setSelectedUserId(user._id)}
            className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100 ${
              selectedUserId === user._id ? 'bg-gray-100' : ''
            }`}
          >
            <img
              src={user.profilePicture || '/default-avatar.png'}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chat Window */}
      <div className="flex-1 bg-gray-50">
        <ChatWindow userId={selectedUserId} />
      </div>
    </div>
    </div>
  );
};

export default DoctorMessengerPage;
