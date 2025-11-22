const User = require('../../models/User');

module.exports = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const profilePicture = req.file?.path || ''; 
    //  console.log(req.body);
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Email already in use' });

    const newUser = new User({
      name,
      email,
      password,
      role: 'admin',
      isVerified: true,
      profilePicture,
    });

    await newUser.save();

    res.status(201).json({
      message: 'Admin registered successfully',
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        profilePicture: newUser.profilePicture,
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Admin registration failed', error: error.message });
  }
};
