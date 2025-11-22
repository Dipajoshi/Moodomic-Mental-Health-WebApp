const mongoose = require('mongoose');

const MoodEntrySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  primaryMood: {
    type: String,
    enum: ['Joy', 'Trust', 'Fear', 'Surprise', 'Sadness', 'Disgust', 'Anger', 'Anticipation'],
    required: true,
  },

  subMood: {
    type: String,
    required: true,
  },

  intensity: {
    type: Number,
    min: 1,
    max: 5,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  timestamp: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

module.exports = mongoose.model('MoodEntry', MoodEntrySchema);
