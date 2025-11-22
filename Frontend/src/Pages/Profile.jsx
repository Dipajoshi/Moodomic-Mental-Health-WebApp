import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../utils/config';
import { useAuth } from '../Context/AuthContext';
import EditProfileForm from '../Components/Profile/ProfileEditForm';
import ChangePasswordButton from '../Components/Profile/ChangePasswordButton';
import { FaUserCircle } from 'react-icons/fa';
import Header from '../Components/Header'


const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  // Toggle states for grouped sections
  const [showPersonal, setShowPersonal] = useState(false);
  const [showHealth, setShowHealth] = useState(false);
  const [showLifestyle, setShowLifestyle] = useState(false);
  const [showReminders, setShowReminders] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${BACKEND_BASE_URL}/api/user-profile`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setProfile(res.data);
      } catch (err) {
        console.error('Error fetching profile', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleProfileUpdate = async () => {
    setEditing(false);
    try {
      const res = await axios.get(`${BACKEND_BASE_URL}/api/user-profile`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setProfile(res.data);
    } catch (err) {
      console.error("Failed to fetch updated profile", err);
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure you want to delete your account? This action is irreversible.")) return;

    try {
      const res = await axios.delete(`${BACKEND_BASE_URL}/api/user-profile`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      alert(res.data.message || "Account deleted successfully.");
      localStorage.clear();
      window.location.href = "/login";
    } catch (err) {
      console.error("Failed to delete account", err);
      alert("Error deleting your account. Please try again.");
    }
  };

  if (loading) return <p className="text-center mt-8">Loading...</p>;
  if (!profile) return <p className="text-center mt-8">Profile not found</p>;

  const renderArray = (arr) => (arr?.length ? arr.join(', ') : 'N/A');

  return (
   <div className='pb-30'> <Header/>
   <div className="  max-w-4xl mx-auto p-24">
      
      {!editing ? (
        <>
          {/* Top Profile Summary */}
          <div className="flex flex-col items-center text-center">
            {profile.profilePicture ? (
              <img
                src={`${profile.profilePicture}?t=${new Date().getTime()}`}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover mb-4"
                referrerPolicy="no-referrer"
              />
            ) : (
              <FaUserCircle className="w-32 h-32 text-gray-400 mb-4" />
            )}
            <h2 className="text-2xl font-semibold">{profile.fullName || 'No Name'}</h2>
            <p className="text-gray-600">{profile.email}</p>
            <p className="text-gray-600">Joined: {new Date(profile.dateJoined).toLocaleDateString()}</p>
          </div>

          {/* Grouped Profile Info */}
          <div className="mt-8 space-y-4">
            {/* 🧍‍♂️ Personal Information */}
            <ToggleSection title="🧍‍♂️ Personal Information" open={showPersonal} setOpen={setShowPersonal}>
              <ProfileField label="Full Name" value={profile.fullName} />
              <ProfileField label="Preferred Name" value={profile.preferredName} />
              <ProfileField label="Email Address" value={profile.email} />
              <ProfileField label="Contact Number" value={profile.contactNumber} />
              <ProfileField label="Date of Birth" value={profile.dateOfBirth && new Date(profile.dateOfBirth).toLocaleDateString()} />
              <ProfileField label="Pronouns" value={profile.pronouns} />
              <ProfileField label="Location/Timezone" value={profile.location} />
              <ProfileField label="Emoji Representation" value={profile.emojiRepresentation} />
              <ProfileField label="Bio" value={profile.bio} />
              <ProfileField label="Favorite Quote" value={profile.favoriteQuote} />
            </ToggleSection>

            {/* 🧠 Health & Wellness */}
            <ToggleSection title="🧠 Health & Wellness" open={showHealth} setOpen={setShowHealth}>
              <ProfileField label="Diseases" value={renderArray(profile.diseases)} />
              <ProfileField label="Medications" value={renderArray(profile.medications)} />
              <ProfileField label="Therapy History" value={profile.therapyHistory || 'N/A'} />
              <ProfileField label="Mood Goals" value={profile.moodGoals} />
              <ProfileField label="Assigned Doctor" value={profile.assignedDoctor || 'Not Assigned'} />
              <ProfileField label="Allow Doctor View Journal" value={profile.allowDoctorViewJournal ? 'Yes' : 'No'} />
              <ProfileField label="Allow Doctor Recommendations" value={profile.allowDoctorRecommendations ? 'Yes' : 'No'} />
            </ToggleSection>

            {/* 💡 Lifestyle & Interests */}
            <ToggleSection title="💡 Lifestyle & Interests" open={showLifestyle} setOpen={setShowLifestyle}>
              <ProfileField label="Interests" value={renderArray(profile.interests)} />
              <ProfileField label="Favorite Things" value={renderArray(profile.favoriteThings)} />
              <ProfileField label="Vibe Tags" value={renderArray(profile.vibeTags)} />
              <ProfileField label="Total Mood Entries" value={profile.totalMoodEntries} />
              <ProfileField label="AI Tone Preference" value={profile.aiTonePreference} />
            </ToggleSection>

            {/* ⏰ Reminders & Notifications */}
            <ToggleSection title="⏰ Reminders & Notifications" open={showReminders} setOpen={setShowReminders}>
              <ProfileField label="Mood Reminder" value={profile.moodReminder?.enabled ? `Yes at ${profile.moodReminder.time}` : 'No'} />
              <ProfileField label="Journal Reminder" value={profile.journalReminder?.enabled ? `Yes at ${profile.journalReminder.time}` : 'No'} />
              <ProfileField label="Follow-Up Notification" value={profile.followUpNotification?.enabled ? `Yes at ${profile.followUpNotification.time}` : 'No'} />
            </ToggleSection>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-col gap-2 items-center">
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>
            <button
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              onClick={handleDeleteAccount}
            >
              Delete My Account
            </button>
            <ChangePasswordButton email={profile.email} />
          </div>
        </>
      ) : (
        <EditProfileForm
          profile={profile}
          onSave={handleProfileUpdate}
          onCancel={() => setEditing(false)}
        />
      )}
    </div>
    </div>
  );
};

const ProfileField = ({ label, value }) => (
  <div>
    <p className="font-semibold">{label}:</p>
    <p className="text-gray-700">{value || 'N/A'}</p>
  </div>
);

const ToggleSection = ({ title, open, setOpen, children }) => (
  <div className="border rounded-xl shadow-sm p-4">
    <button
      onClick={() => setOpen(!open)}
      className="text-lg font-bold flex justify-between w-full text-left"
    >
      {title}
      <span>{open ? '▲' : '▼'}</span>
    </button>
    {open && <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>}
  </div>
);

export default ProfilePage;
