const jwt = require('jsonwebtoken'); 
const User = require('../../models/User');
const Doctor = require('../../models/Doctor');
const sendEmail = require('../../utils/sendEmail');

const generateVerificationToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1m' });
};

const registerDoctor = async (req, res) => {
  try {
    const { name, email, password, speciality, phoneNumber, bio } = req.body;

    if (!req.files || !req.files.profilePicture || !req.files.cv) {
      return res.status(400).json({ message: 'Profile picture and CV are required' });
    }

    const profilePicture = req.files.profilePicture[0].path;
    const cv = req.files.cv[0].path;

    const existingUser = await User.findOne({ email });
    const existingDoctor = await Doctor.findOne({ email });
    
    if (existingUser||existingDoctor) {
      if (existingUser.isVerified) {
        return res.status(400).json({ message: 'Email already in use' });

      }
      else {
          await existingDoctor.deleteOne();
          await existingUser.deleteOne(); 
      }
    }
    const user = await User.create({
      name,
      email,
      password,
      role: 'doctor',
      isVerified: false,
      profilePicture: profilePicture,
    });

    await Doctor.create({
      userId: user._id,
      name,
      email,
      speciality,
      phoneNumber,
      bio,
      profilePicture,
      cv,
      isAdminVerified: false,
    });

    const token = generateVerificationToken(user._id);
    const verificationUrl = `${process.env.BACKEND_URL}/api/auth/verify/${token}`;

    const message = `Hi ${name},\n\nWelcome to MoodMate! Please verify your email:\n\n${verificationUrl}`;

    await sendEmail(email, 'Verify Your Email', message);

    res.status(201).json({ message: 'Doctor registered. Please verify your email.' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Doctor registration failed', error: err.message });
  }
};

module.exports = registerDoctor;
