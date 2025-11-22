const User = require('../../models/User');

// GET all admins
exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await User.find({ role: 'admin' }).select('-password');
    res.json(admins);
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};

// GET a specific admin by ID
exports.getAdminById = async (req, res) => {
  try {
    const admin = await User.findOne({ _id: req.params.id, role: 'admin' }).select('-password');
    if (!admin) return res.status(404).json({ error: 'Admin not found' });
    res.json(admin);
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};

// DELETE a specific admin
// exports.deleteAdmin = async (req, res) => {
//   try {
//     const admin = await User.findOneAndDelete({ _id: req.params.id, role: 'admin' });
//     if (!admin) return res.status(404).json({ error: 'Admin not found' });
//     res.json({ message: 'Admin deleted successfully' });
//   } catch (error) {
//     res.status(500).json({ error: 'Server Error' });
//   }
// };

exports.deleteAdmin = async (req, res) => {
  try {
    const adminIdToDelete = req.params.id;
    const requestingAdminId = req.user._id; // Assuming you're using middleware that adds req.user

    // 1. Prevent self-deletion
    if (adminIdToDelete === String(requestingAdminId)) {
      return res.status(403).json({ error: "You cannot delete your own admin account" });
    }

    // 2. Check how many admins are remaining
    const totalAdmins = await User.countDocuments({ role: 'admin' });
    if (totalAdmins <= 2) {
      return res.status(403).json({ error: "Cannot delete admin: at least two admins must remain" });
    }

    // 3. Attempt to delete the target admin
    const admin = await User.findOneAndDelete({ _id: adminIdToDelete, role: 'admin' });
    if (!admin) {
      return res.status(404).json({ error: 'Admin not found' });
    }

    res.json({ message: 'Admin deleted successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server Error' });
  }
};



// DELETE multiple admins
exports.deleteMultipleAdmins = async (req, res) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || !ids.length) {
      return res.status(400).json({ error: 'IDs array is required' });
    }

    await User.deleteMany({ _id: { $in: ids }, role: 'admin' });
    res.json({ message: 'Admins deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};
