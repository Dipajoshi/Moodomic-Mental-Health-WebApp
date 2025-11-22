const Doctor = require('../../models/Doctor');

// GET /api/doctors/profile
exports.getDoctorProfile = async (req, res) => {
  try {
    // Find doctor by linked userId, not doctor _id
    const doctor = await Doctor.findOne({ userId: req.user._id }).select('-password');
    
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor profile not found' });
    }

    res.status(200).json(doctor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching profile' });
  }
};
