const User = require('../../models/User');
const Doctor = require('../../models/Doctor');

//Get All Doctors
const getAllDoctors = async (req, res) => {
    
    try {
    const doctors = await Doctor.find({}, 'userId name email speciality phoneNumber isAdminVerified createdAt updatedAt')
      .populate('userId', '_id isVerified profilePicture');

   const simplifiedDoctors = doctors
  .filter(doc => doc.userId) 
  .map(doc => ({
    _id: doc.userId._id,
    name: doc.name,
    email: doc.email,
    speciality: doc.speciality,
    phoneNumber: doc.phoneNumber,
    isEmailVerified: doc.userId.isVerified,
    isAdminVerified: doc.isAdminVerified,
    profilePicture: doc.userId.profilePicture,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  }));


    res.json(simplifiedDoctors);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch doctors', error: error.message });
  }
};
//Get Doctor by ID
const getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const doctor = await Doctor.findOne({ userId: id }).populate('userId', '-password');
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    const {
      userId,
      speciality,
      phoneNumber,
      cv,
      isAdminVerified,
      servicesOffered,
      oneToOnePatients,
      groupsCreated,
      bio,
      createdAt,
      updatedAt
    } = doctor;

    const response = {
      _id: userId._id,
      name: userId.name,
      email: userId.email,
      profilePicture: userId.profilePicture,
      isEmailVerified: userId.isVerified,
      role: userId.role,
      speciality,
      phoneNumber,
      cv,
      isAdminVerified,
      servicesOffered,
      oneToOnePatients,
      groupsCreated,
      bio,
      createdAt,
      updatedAt
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch doctor', error: error.message });
  }
};


//Verify Doctor

const verifyDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (!user.isVerified) {
      return res.status(400).json({ message: 'User has not verified their email yet' });
    }

    const doctor = await Doctor.findOneAndUpdate(
      { userId: id },
      { isAdminVerified: true },
      { new: true }
    );

    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    res.json({ message: 'Doctor verified successfully', doctor });

  } catch (error) {
    res.status(500).json({ message: 'Verification failed', error: error.message });
  }
};



//Delete Doctor by ID
const deleteDoctorById = async (req, res) => {
  try {
    const { id } = req.params;
    await Doctor.findOneAndDelete({ userId: id });
    await User.findByIdAndDelete(id);
    res.json({ message: 'Doctor deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete doctor', error: error.message });
  }
};

//Delete Multiple Doctors
const deleteMultipleDoctors = async (req, res) => {
  try {
    const { ids } = req.body; 
    await Doctor.deleteMany({ userId: { $in: ids } });
    await User.deleteMany({ _id: { $in: ids } });
    res.json({ message: 'Doctors deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Bulk deletion failed', error: error.message });
  }
};

module.exports = {
  getAllDoctors,
  getDoctorById,
  verifyDoctor,
  deleteDoctorById,
  deleteMultipleDoctors,
};
       

