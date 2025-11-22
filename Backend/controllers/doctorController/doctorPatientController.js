const mongoose = require('mongoose');
const User = require('../../models/User');
const UserProfile = require('../../models/UserProfile');
const SubscriptionRequest = require('../../models/SubscriptionRequest');
const MoodEntry = require('../../models/MoodEntry');
const Journal = require('../../models/Journal');

async function isDoctorConnectedToUser(doctorUserId, targetUserId) {
  // Check SubscriptionRequest accepted
  const sub = await SubscriptionRequest.findOne({
    user: targetUserId,
    doctor: doctorUserId,
    status: 'accepted'
  });
  if (sub) return true;

  // Check UserProfile.assignedDoctor
  const profile = await UserProfile.findOne({ userId: targetUserId });
  if (profile && profile.assignedDoctor?.toString() === doctorUserId.toString()) {
    return true;
  }

  // Check Doctor.oneToOnePatients
  const doctorProfile = await mongoose.model('Doctor').findOne({ userId: doctorUserId });
  if (doctorProfile?.oneToOnePatients?.some(p => p.toString() === targetUserId.toString())) {
    return true;
  }

  return false;
}

async function getUserHistory(req, res) {
  try {
    const doctorUserId = req.user._id;
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: 'Invalid user id' });
    }

    const connected = await isDoctorConnectedToUser(doctorUserId, userId);
    if (!connected) {
      return res.status(403).json({ error: 'You are not connected to this user' });
    }

    const [user, moods, journals] = await Promise.all([
      User.findById(userId).select('name email profilePicture'),
      MoodEntry.find({ user: userId }).sort({ timestamp: -1 }),
      Journal.find({ userId }).sort({ timestamp: -1 })
    ]);

    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json({ user, moods, journals });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = { getUserHistory };
