const User = require('../../models/User');
const Doctor = require('../../models/Doctor');
const Testimonial = require('../../models/Testimonial');
const Journal = require('../../models/Journal');
const MoodEntry = require('../../models/MoodEntry');

module.exports = async (req, res) => {
  try {
    // USERS
    const totalUsers = await User.countDocuments({ role: 'user' });
    const verifiedUsers = await User.countDocuments({ role: 'user', isVerified: true });
    const unverifiedUsers = totalUsers - verifiedUsers;

    // DOCTORS
    const totalDoctors = await User.countDocuments({ role: 'doctor' });
    const adminVerifiedDoctors = await Doctor.countDocuments({ isAdminVerified: true });
    const notAdminVerifiedDoctors = await Doctor.countDocuments({ isAdminVerified: false });

    // ADMINS
    const totalAdmins = await User.countDocuments({ role: 'admin' });

    // OTHER COLLECTIONS
    const totalTestimonials = await Testimonial.countDocuments();
    const totalJournals = await Journal.countDocuments();
    const totalMoodEntries = await MoodEntry.countDocuments();

    res.status(200).json({
      users: {
        total: totalUsers,
        verified: verifiedUsers,
        unverified: unverifiedUsers,
      },
      doctors: {
        total: totalDoctors,
        verified: adminVerifiedDoctors,
        unverified: notAdminVerifiedDoctors,
      },
      admins: {
        total: totalAdmins,
      },
      content: {
        testimonials: totalTestimonials,
        journals: totalJournals,
        moodEntries: totalMoodEntries,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard stats', error: error.message });
  }
};
