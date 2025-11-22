const User = require('../../models/User');
const UserProfile = require('../../models/UserProfile');
const Testimonial=require('../../models/Testimonial')
// Get all users 
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

// Get detailed user info by ID
exports.getUserDetails = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    const profile = await UserProfile.findOne({ userId: user._id });

    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json({ user, profile });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user details' });
  }
};

// Delete single user
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    await UserProfile.deleteOne({ userId });
    await User.findByIdAndDelete(userId);
    await Testimonial.deleteMany({ userId });
    
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
};

// Bulk delete users
exports.deleteMultipleUsers = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!Array.isArray(ids) || !ids.length) {
      return res.status(400).json({ error: 'No user IDs provided' });
    }

    await UserProfile.deleteMany({ userId: { $in: ids } });
    await User.deleteMany({ _id: { $in: ids } });
    await Testimonial.deleteMany({ userId: { $in: ids} });
    
    res.json({ message: 'Users deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete users' });
  }
};
