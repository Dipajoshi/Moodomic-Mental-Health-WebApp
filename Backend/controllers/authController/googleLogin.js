const { OAuth2Client } = require("google-auth-library");
const User = require('../../models/User');
const UserProfile = require('../../models/UserProfile');

const jwt = require("jsonwebtoken");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};


const googleLogin = async (req, res) => {
  const { token } = req.body;
  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture, sub } = payload;
    let user = await User.findOne({ email });

    if (user && !user.isGoogleLogin) {
      user.isGoogleLogin = true;
      user.googleId = sub;
      await user.save();

    }
    else if (!user) {
      user = new User({
        name,
        email,
        isGoogleLogin: true,
        googleId: sub,
        profilePicture:picture,
      });

      await user.save();
      await UserProfile.create({userId:user._id,fullName:name,email, profilePicture:picture,});
      
    } 

    const authToken = generateToken(user);
    res.status(200).json({
      message: "Google Login successful",
      token: authToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role:user.role,
        profilePicture:user.profilePicture,
      },
    });
  } catch (error) {
    console.error("Google login error:", error);
    res.status(401).json({ message: "Google authentication failed" });
  }
};

module.exports = googleLogin;
