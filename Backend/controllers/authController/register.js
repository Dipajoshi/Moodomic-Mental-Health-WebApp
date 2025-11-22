const User = require('../../models/User');
const UserProfile = require('../../models/UserProfile');

const sendEmail = require('../../utils/sendEmail');
const jwt = require('jsonwebtoken');

const generateVerificationToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1m' });
};

module.exports = generateVerificationToken;


const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    const existingUserProfile = await UserProfile.findOne({ email });

    if (existingUser) {
      if (existingUser.isVerified) {
        return res.status(400).json({
          message: 'User already exists'
        });
      }
      else {
        if(existingUserProfile){
          await existingUserProfile.deleteOne();

        }
        await existingUser.deleteOne();
      }
    }

    const user = await User.create({ name, email, password, isVerified: false });
                 await UserProfile.create({userId:user._id,fullName:name,email,});
    

    const verificationToken = generateVerificationToken(user._id);
    const verificationUrl = `${process.env.BACKEND_URL}/api/auth/verify/${verificationToken}`;

    const message = `Hi ${name},\n\nWelcome to Moodmate! Please verify your email by clicking the link below:\n\n${verificationUrl}\n\nThis link is valid for min.`;

    await sendEmail(email, 'Verify Your Moodmate Email', message);

    res.status(201).json({ message: 'User registered. Please check your email to verify your account.' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Registration failed' });
  }
};

module.exports = register;
