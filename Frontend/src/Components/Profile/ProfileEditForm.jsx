import React, { useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';

const ProfileEditForm = ({ profile, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    ...profile,
    profilePicture: null,
    moodReminder: profile.moodReminder || {},
    journalReminder: profile.journalReminder || {},
    followUpNotification: profile.followUpNotification || {},
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === 'file') {
      setFormData((prev) => ({ ...prev, profilePicture: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleArrayChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value.split(',').map((item) => item.trim()),
    }));
  };

  const handleNestedToggle = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();

      for (const key in formData) {
        const value = formData[key];
        if (key === 'profilePicture' && value) {
          data.append('profilePicture', value);
        } else if (
          typeof value === 'object' &&
          !Array.isArray(value) &&
          value !== null
        ) {
          for (const subKey in value) {
            data.append(`${key}.${subKey}`, value[subKey]);
          }
        } else if (Array.isArray(value)) {
          value.forEach((item) => data.append(`${key}[]`, item));
        } else if (value !== null) {
          data.append(key, value);
        }
      }

      const res = await axios.post(
        `${BACKEND_BASE_URL}/api/user-profile`,
        data,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      onSave(res.data);
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('Failed to update profile');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white p-6 rounded-xl shadow-md"
    >
      <h2 className="text-xl font-bold text-gray-700 mb-4">Edit Profile</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Basic Inputs */}
        <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
        <InputField label="Preferred Name" name="preferredName" value={formData.preferredName} onChange={handleChange} />
        <InputField label="Contact Number" name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
        <InputField label="Location" name="location" value={formData.location} onChange={handleChange} />
        <InputField label="Date of Birth" name="dateOfBirth" type="date" value={formData.dateOfBirth?.slice(0, 10) || ''} onChange={handleChange} />
        <InputField label="Pronouns" name="pronouns" value={formData.pronouns} onChange={handleChange} />
      </div>

      {/* Profile Picture */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Profile Picture</label>
        <input
          type="file"
          accept="image/*"
          name="profilePicture"
          onChange={handleChange}
          className="block w-full border p-2 border-gray-300 rounded-md"
        />
      </div>

      {/* Textarea Fields */}
      <TextareaField label="Bio" name="bio" value={formData.bio} onChange={handleChange} />
      <TextareaField label="Mood Goals" name="moodGoals" value={formData.moodGoals} onChange={handleChange} />

      {/* Array Inputs */}
      {[
        { label: 'Diseases', name: 'diseases' },
        { label: 'Medications', name: 'medications' },
        { label: 'Interests', name: 'interests' },
        { label: 'Favorite Things', name: 'favoriteThings' },
        { label: 'Vibe Tags', name: 'vibeTags' },
      ].map(({ label, name }) => (
        <InputField
          key={name}
          label={`${label} (comma separated)`}
          name={name}
          value={formData[name]?.join(', ') || ''}
          onChange={(e) => handleArrayChange(name, e.target.value)}
        />
      ))}

      {/* Other Inputs */}
      <InputField label="Favorite Quote" name="favoriteQuote" value={formData.favoriteQuote} onChange={handleChange} />
      <InputField label="Emoji Representation" name="emojiRepresentation" value={formData.emojiRepresentation} onChange={handleChange} />
      <InputField label="AI Tone Preference" name="aiTonePreference" value={formData.aiTonePreference} onChange={handleChange} />

      {/* Checkboxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t">
        <CheckboxField label="Allow Doctor Recommendations" name="allowDoctorRecommendations" checked={formData.allowDoctorRecommendations} onChange={handleChange} />
        <CheckboxField label="Allow Doctor to View Journal" name="allowDoctorViewJournal" checked={formData.allowDoctorViewJournal} onChange={handleChange} />
      </div>

      {/* Reminders */}
      {[
        { label: 'Mood Reminder', key: 'moodReminder' },
        { label: 'Journal Reminder', key: 'journalReminder' },
        { label: 'Follow-Up Notification', key: 'followUpNotification' },
      ].map(({ label, key }) => (
        <div key={key} className="border-t pt-4">
          <CheckboxField
            label={`${label} Enabled`}
            checked={formData[key]?.enabled || false}
            onChange={(e) => handleNestedToggle(key, 'enabled', e.target.checked)}
          />
          <input
            type="time"
            value={formData[key]?.time || ''}
            onChange={(e) => handleNestedToggle(key, 'time', e.target.value)}
            className="mt-2 border border-gray-300 p-2 rounded-md w-40"
          />
        </div>
      ))}

      {/* Buttons */}
      <div className="flex gap-4 pt-6">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-400 hover:bg-gray-500 text-white px-5 py-2 rounded-lg shadow"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

const InputField = ({ label, name, value, onChange, type = 'text' }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value || ''}
      onChange={onChange}
      className="w-full border border-gray-300 p-2 rounded-md"
    />
  </div>
);

const TextareaField = ({ label, name, value, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <textarea
      name={name}
      value={value || ''}
      onChange={onChange}
      className="w-full border border-gray-300 p-2 rounded-md"
      rows={3}
    />
  </div>
);

const CheckboxField = ({ label, name, checked, onChange }) => (
  <label className="flex items-center gap-2">
    <input
      type="checkbox"
      name={name}
      checked={checked || false}
      onChange={onChange}
    />
    {label}
  </label>
);

export default ProfileEditForm;