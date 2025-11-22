const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  speciality: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  cv: { type: String, required: true },
  isAdminVerified: { type: Boolean, default: false },

  servicesOffered: [
    {
      title: { type: String, required: true },
      description: { type: String, required: true },
    },
  ],

  oneToOnePatients: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  groupsCreated: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Group' }],
  bio: { type: String, default: '' },
  profilePicture: { type: String, default: '' },

},{ timestamps: true });


module.exports = mongoose.model('Doctor', doctorSchema);

 