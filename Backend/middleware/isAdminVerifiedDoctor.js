const Doctor = require('../models/Doctor');

const isAdminVerifiedDoctor = async (req, res, next) => {
  try {
    const user = req.user;

    if (!user || user.role !== 'doctor') {
      return res.status(403).json({ message: 'Access denied: Not a doctor' });
    }

    const doctor = await Doctor.findOne({ userId: user._id });

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

    if (!doctor.isAdminVerified) {
      return res.status(403).json({doctor,
        message: 'Your profile is under review. Only limited actions are allowed until admin verification.',
      });
    }

    req.doctor = doctor; 
    next();
  } catch (error) {
    res.status(500).json({ message: 'Doctor verification check failed', error: error.message });
  }
};

module.exports = isAdminVerifiedDoctor;
