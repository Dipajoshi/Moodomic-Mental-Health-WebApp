const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
},
  fullName: String,
  profilePicture: String,
  dateJoined: {
    type: Date,
    default: Date.now,
  },
  assignedDoctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  totalMoodEntries: {
    type: Number,
    default: 0,
  },
  contactNumber: String,
  dateOfBirth: Date,
  pronouns: String,
  location: String,
  preferredName: String,
  bio: String,
  diseases: [String],
  medications: [String],
  therapyHistory: String,
  moodGoals: String,
  interests: [String],
  favoriteThings: [String],
  vibeTags: [String],
  favoriteQuote: String,
  emojiRepresentation: String,
  allowDoctorViewJournal: {
    type: Boolean,
    default: true,
  },
  allowDoctorRecommendations: {
    type: Boolean,
    default: true,
  },
  moodReminder: {
    enabled: Boolean,
    time: String,
  },
  journalReminder: {
    enabled: Boolean,
    time: String,
  },
  followUpNotification: {
    enabled: Boolean,
    time: String,
  },
  aiTonePreference: {
    type: String,
    enum: ['Friendly', 'Supportive', 'Reflective', 'Straightforward', 'Humorous'],
  },
}, { timestamps: true });

module.exports = mongoose.model('UserProfile', userProfileSchema);
