const stringSimilarity = require('string-similarity');
const SubscriptionRequest = require('../../models/SubscriptionRequest');
const Doctor = require('../../models/Doctor');
const UserProfile = require('../../models/UserProfile');

// ========== USER-SIDE FUNCTIONS ==========


// Explore all verified doctors

exports.exploreDoctors = async (req, res) => {
  try {
    const page = parseInt(req.query.page);
    const limit = parseInt(req.query.limit);
    const userId = req.user._id;
    const isPaginated = !isNaN(page) && !isNaN(limit);
    // 1. Find already connected (pending or accepted) doctor User._ids
    const excludedDoctorUserIds = await SubscriptionRequest.find({
      user: userId,
       status: { $in: ['pending', 'accepted'] }
    }).distinct('doctor');  // These are User._id
    // 2. Find Doctors that are admin verified AND not already subscribed/requested
    const query = {
      isAdminVerified: true,
      userId: { $nin: excludedDoctorUserIds }  
    };

    const totalDoctors = await Doctor.countDocuments(query);

    let doctorsQuery = Doctor.find(query).populate('userId', 'name email profilePicture ');

    if (isPaginated) {
      const skip = (page - 1) * limit;
      doctorsQuery = doctorsQuery.skip(skip).limit(limit);
    }

    const doctors = await doctorsQuery.lean();

    const response = {
      doctors,
      totalDoctors,
      currentPage: isPaginated ? page : 1,
      totalPages: isPaginated ? Math.ceil(totalDoctors / limit) : 1
    };

    res.json(response);
  } catch (error) {
    console.error('ExploreDoctors Error:', error);
    res.status(500).json({ error: 'Server error while fetching doctors' });
  }
};

// Subscribe to a doctor
exports.subscribeDoctor = async (req, res) => {
  const userId = req.user._id;
  const doctorId = req.params.doctorId;

  try {
    // Check for any existing subscription request
    const existing = await SubscriptionRequest.findOne({ user: userId, doctor: doctorId });

    if (existing) {
      if (existing.status === 'pending' || existing.status === 'accepted') {
        return res.status(400).json({ error: 'Already requested or subscribed' });
      }

      // If previously rejected, allow retry by deleting the rejected request
      if (existing.status === 'rejected') {
        await SubscriptionRequest.deleteOne({ _id: existing._id });
      }
    }

    // Create a new request
    const request = await SubscriptionRequest.create({ user: userId, doctor: doctorId });
    res.json({ message: 'Subscription request sent', request });

  } catch (err) {
    console.error('SubscribeDoctor Error:', err);
    res.status(500).json({ error: 'Failed to send subscription request' });
  }
};

// Get all currently subscribed doctors
exports.getSubscribedDoctor = async (req, res) => {
  try {
    const requests = await SubscriptionRequest.find({
      user: req.user._id,
      status: 'accepted'
    }).populate('doctor', 'name email profilePicture ');

    if (!requests || requests.length === 0) {
      return res.status(404).json({ error: 'No subscribed doctors found' });
    }

    // Extract doctor details from requests
    const doctors = requests.map(req => req.doctor);

    res.json(doctors);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch doctors' });
  }
};


// Unsubscribe doctor
exports.unsubscribeDoctor = async (req, res) => {
  try {
    const result = await SubscriptionRequest.findOneAndDelete({
      user: req.user._id,
      doctor: req.params.doctorId
    });

    if (!result) return res.status(404).json({ error: 'No subscription found' });

    res.json({ message: 'Unsubscribed successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to unsubscribe' });
  }
};


// get pending doctors

exports.getPendingDoctors = async (req, res) => {
  try {
    const requests = await SubscriptionRequest.find({
      user: req.user._id,
      status: 'pending'
    }).populate('doctor', 'name email profilePicture ');

    const doctors = requests.map(r => r.doctor);
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch pending doctors' });
  }
};

//cancel subscription pending request
exports.cancelDoctorRequest = async (req, res) => {
  try {
    const result = await SubscriptionRequest.findOneAndDelete({
      user: req.user._id,
      doctor: req.params.doctorId,
      status: 'pending'
    });

    if (!result) return res.status(404).json({ error: 'No pending request found' });

    res.json({ message: 'Pending request cancelled' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to cancel request' });
  }
};


exports.searchDoctorsByName = async (req, res) => {
  try {
    const { name, limit } = req.query;
    const resultLimit = parseInt(limit) || 10;

    if (!name) return res.status(400).json({ error: 'Name is required' });

    const currentUserId = req.user._id;

    // Exclude already requested or accepted doctors
    const subscriptions = await SubscriptionRequest.find({
      user: currentUserId,
      status: { $in: ['pending', 'accepted'] }
    }).select('doctor');

    const excludedDoctorIds = subscriptions.map(sub => sub.doctor.toString());

    const doctors = await Doctor.find({
      isAdminVerified: true,
      _id: { $nin: excludedDoctorIds }
    }).populate('userId', 'name email profilePicture ').lean();

    const similarDoctors = doctors
      .filter(doc => doc.userId?.name)
      .map(doc => ({
        ...doc,
        similarity: stringSimilarity.compareTwoStrings(doc.userId.name.toLowerCase(), name.toLowerCase())
      }))
      .filter(doc => doc.similarity > 0.2)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, resultLimit);

    res.json({ doctors: similarDoctors });
  } catch (err) {
    console.error('searchDoctorsByName Error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};


exports.searchDoctorsBySpecialization = async (req, res) => {
  const query = req.query.speciality?.toLowerCase();
  const limit = parseInt(req.query.limit) || 10;
  const userId = req.user._id;

  if (!query) {
    return res.status(400).json({ error: 'speciality query missing' });
  }

  try {
    // Fetch all verified doctors
    const allDoctors = await Doctor.find({ isAdminVerified: true })
      .populate('userId', 'name email profilePicture')
      .lean();

    // Get doctor IDs already pending or accepted for this user
    const connectedDoctorIds = await SubscriptionRequest.find({
      user: userId,
      status: { $in: ['pending', 'accepted'] }
    }).distinct('doctor');

    // Filter doctors not already requested or accepted
    const unconnectedDoctors = allDoctors.filter(
      doc => !connectedDoctorIds.includes(doc._id.toString())
    );

    // Rank based on string similarity of 'speciality'
    const ranked = unconnectedDoctors.map(doc => {
      const similarity = stringSimilarity.compareTwoStrings(
        query,
        doc.speciality.toLowerCase()
      );
      return { ...doc, similarity };
    });

    // Sort and return top-N results
    const sorted = ranked
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, limit);

    res.json({ results: sorted });

  } catch (err) {
    console.error('Error in searchByspeciality:', err);
    res.status(500).json({ error: 'Server error' });
  }
};



// Get full doctor details using doctor User._id (not Doctor._id)
exports.getDoctorDetailsByUserId = async (req, res) => {
  try {
    const doctorUserId = req.params.doctorUserId;

    const doctor = await Doctor.findOne({ userId: doctorUserId })
      .populate('userId', 'name email profilePicture ') // Basic user info
      .lean();

    if (!doctor) {
      return res.status(404).json({ error: 'Doctor profile not found' });
    }

    res.json({ doctor });
  } catch (err) {
    console.error('Error fetching doctor profile:', err);
    res.status(500).json({ error: 'Server error while fetching doctor profile' });
  }
};







// ========== DOCTOR-SIDE FUNCTIONS ==========

// View all pending subscription requests
exports.getSubscriptionRequests = async (req, res) => {
  try {
    const requests = await SubscriptionRequest.find({
      doctor: req.user._id,
      status: 'pending'
    }).populate('user', 'name email profilePicture');

    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
};

// Verify (accept/reject) a subscription request
exports.verifySubscription = async (req, res) => {
  const { status } = req.body;
  if (!['accepted', 'rejected'].includes(status)) return res.status(400).json({ error: 'Invalid status' });

  try {
    const updated = await SubscriptionRequest.findOneAndUpdate(
      { doctor: req.user._id, user: req.params.userId },
      { status, respondedAt: new Date() },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Request not found' });

    res.json({ message: `Subscription ${status}`, updated });
  } catch (err) {
    res.status(500).json({ error: 'Verification failed' });
  }
};

// View list of accepted patients
exports.getAcceptedPatients = async (req, res) => {
  try {
    const patients = await SubscriptionRequest.find({
      doctor: req.user._id,
      status: 'accepted'
    }).populate('user', 'name email profilePicture');

    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch patients' });
  }
};

// Get full patient details
exports.getPatientDetails = async (req, res) => {
  try {
    const isAccepted = await SubscriptionRequest.findOne({
      doctor: req.user._id,
      user: req.params.userId,
      status: 'accepted'
    });

    if (!isAccepted) return res.status(403).json({ error: 'Access denied' });

    const profile = await UserProfile.findOne({ userId: req.params.userId });
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch patient info' });
  }
};

// Remove a patient
exports.removePatient = async (req, res) => {
  try {
    const deleted = await SubscriptionRequest.findOneAndDelete({
      doctor: req.user._id,
      user: req.params.userId,
      status: 'accepted'
    });

    if (!deleted) return res.status(404).json({ error: 'Patient not found' });

    res.json({ message: 'Patient removed' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove patient' });
  }
};
