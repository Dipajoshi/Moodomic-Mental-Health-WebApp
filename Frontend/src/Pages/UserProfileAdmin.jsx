import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import AdminHeader from '../Components/AdminHeader'
import AdminSidebar from '../Components/AdminSidebar'
import { BACKEND_BASE_URL } from '../utils/config';

const UserProfileAdmin = () => {
  const { id } = useParams();
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${BACKEND_BASE_URL}/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserData(res.data);
    } catch (err) {
      console.error('Error fetching user:', err);
      setError('User not found or error fetching data.');
    }
  };

  if (error) return <div className="text-red-500 p-4">{error}</div>;
  if (!userData) return <div className="p-4">Loading...</div>;

  const { user, profile } = userData;

  return (
    <div>
      <AdminHeader />
      <div >
        <AdminSidebar />

        <div className=" space-y-6 pt-[5rem] pl-[18rem] p-8">
          {/* Basic Info */}
          <div className="flex items-center space-x-6 ">
            <img
              src={profile?.profilePicture || user.profilePicture || '/default-avatar.png'}
              alt="Profile"
              className="w-24 h-24 rounded-full border object-cover"
            />
            <div>
              <h2 className="text-2xl font-bold">{profile?.fullName || user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-700">Preferred Name: {profile?.preferredName || '—'}</p>
              <p className="text-sm">Pronouns: {profile?.pronouns || '—'}</p>
              <p className="text-sm">Google Login: {user.isGoogleLogin ? 'Yes' : 'No'}</p>
              <p className="text-sm">Verified: {user.isVerified ? 'Yes' : 'No'}</p>
            </div>
          </div>

          {/* Profile Section */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Profile Details</h3>
            <div className="grid grid-cols-4 gap-4 text-sm">
              <p><strong>Date of Birth:</strong> {new Date(profile?.dateOfBirth).toLocaleDateString() || '—'}</p>
              <p><strong>Contact Number:</strong> {profile?.contactNumber || '—'}</p>
              <p><strong>Location:</strong> {profile?.location || '—'}</p>
              <p><strong>Date Joined:</strong> {new Date(profile?.dateJoined).toLocaleDateString()}</p>
              <p><strong>AI Tone Preference:</strong> {profile?.aiTonePreference || '—'}</p>
              <p><strong>Mood Goals:</strong> {profile?.moodGoals || '—'}</p>
              <p><strong>Emoji Representation:</strong> {profile?.emojiRepresentation || '—'}</p>
              <p><strong>Favorite Quote:</strong> {profile?.favoriteQuote || '—'}</p>
            </div>
          </div>

          {/* Bio */}
          <div>
            <h3 className="text-xl font-semibold mb-1">Bio</h3>
            <p className="text-sm text-gray-800">{profile?.bio || 'No bio provided.'}</p>
          </div>


          {/* Boolean Preferences */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Permissions</h3>
            <ul className="list-disc ml-5 space-y-1 text-sm">
              <li>Allow Doctor Recommendations: {profile?.allowDoctorRecommendations ? 'Yes' : 'No'}</li>
              <li>Allow Doctor View Journal: {profile?.allowDoctorViewJournal ? 'Yes' : 'No'}</li>
            </ul>
          </div>


          <div className="grid grid-cols-4  gap-4 text-sm">
            <div>
              <h3 className="font-semibold">Diseases</h3>
              <p>{profile?.diseases?.filter(Boolean).join(', ') || '—'}</p>
            </div>
            <div>
              <h3 className="font-semibold">Medications</h3>
              <p>{profile?.medications?.filter(Boolean).join(', ') || '—'}</p>
            </div>
            <div>
              <h3 className="font-semibold">Favorite Things</h3>
              <p>{profile?.favoriteThings?.filter(Boolean).join(', ') || '—'}</p>
            </div>
            <div>
              <h3 className="font-semibold">Interests</h3>
              <p>{profile?.interests?.filter(Boolean).join(', ') || '—'}</p>
            </div>
            <div className="col-span-2">
              <h3 className="font-semibold">Vibe Tags</h3>
              <p>{profile?.vibeTags?.filter(Boolean).join(', ') || '—'}</p>
            </div>
          </div>

          {/* Meta Info */}
          <div className="text-sm text-gray-500 text-right">
            <p>Last Updated: {new Date(profile?.updatedAt || user.updatedAt).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileAdmin;
