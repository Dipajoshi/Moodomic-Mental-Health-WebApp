// Components/Profile/GroupedProfileDetails.jsx
import React from 'react';

const ProfileField = ({ label, value }) => (
  <div>
    <p className="font-semibold">{label}:</p>
    <p className="text-gray-700">{value || 'N/A'}</p>
  </div>
);

const GroupedProfileDetails = ({ profile }) => {
  const renderArray = (arr) => (arr?.length ? arr.join(', ') : 'N/A');

  const groupedSections = [
    {
      title: 'General Info',
      fields: [
        { label: 'Preferred Name', value: profile.preferredName },
        { label: 'Assigned Doctor', value: profile.assignedDoctor || 'Not Assigned' },
        { label: 'Total Mood Entries', value: profile.totalMoodEntries },
        { label: 'Contact Number', value: profile.contactNumber },
        { label: 'Date of Birth', value: profile.dateOfBirth && new Date(profile.dateOfBirth).toLocaleDateString() },
        { label: 'Pronouns', value: profile.pronouns },
        { label: 'Location', value: profile.location },
        { label: 'Bio', value: profile.bio },
      ],
    },
    {
      title: 'Health & Mood',
      fields: [
        { label: 'Diseases', value: renderArray(profile.diseases) },
        { label: 'Medications', value: renderArray(profile.medications) },
        { label: 'Therapy History', value: profile.therapyHistory || 'N/A' },
        { label: 'Mood Goals', value: profile.moodGoals },
      ],
    },
    {
      title: 'Lifestyle & Vibes',
      fields: [
        { label: 'Interests', value: renderArray(profile.interests) },
        { label: 'Favorite Things', value: renderArray(profile.favoriteThings) },
        { label: 'Vibe Tags', value: renderArray(profile.vibeTags) },
        { label: 'Favorite Quote', value: profile.favoriteQuote },
        { label: 'Emoji', value: profile.emojiRepresentation },
      ],
    },
    {
      title: 'Reminders & Preferences',
      fields: [
        { label: 'AI Tone Preference', value: profile.aiTonePreference },
        { label: 'Allow Journal View by Doctor', value: profile.allowDoctorViewJournal ? 'Yes' : 'No' },
        { label: 'Allow Doctor Recommendations', value: profile.allowDoctorRecommendations ? 'Yes' : 'No' },
        { label: 'Mood Reminder', value: profile.moodReminder?.enabled ? `Yes at ${profile.moodReminder.time}` : 'No' },
        { label: 'Journal Reminder', value: profile.journalReminder?.enabled ? `Yes at ${profile.journalReminder.time}` : 'No' },
        { label: 'Follow-Up Notification', value: profile.followUpNotification?.enabled ? `Yes at ${profile.followUpNotification.time}` : 'No' },
      ],
    },
  ];

  return (
    <div className="mt-6 w-full">
      {groupedSections.map((section, index) => (
        <details
          key={index}
          className="mb-4 border border-gray-200 rounded-lg"
          open={true}
        >
          <summary className="cursor-pointer font-bold text-lg px-4 py-2 bg-gray-100 rounded-t">
            {section.title}
          </summary>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
            {section.fields.map((field, idx) => (
              <ProfileField key={idx} label={field.label} value={field.value} />
            ))}
          </div>
        </details>
      ))}
    </div>
  );
};

export default GroupedProfileDetails;
