const mongoose = require('mongoose');

const subscriptionRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected'],
    default: 'pending'
  },
  requestedAt: {
    type: Date,
    default: Date.now
  },
  respondedAt: Date
});

subscriptionRequestSchema.index({ user: 1, doctor: 1 }, { unique: true }); 

module.exports = mongoose.model('SubscriptionRequest', subscriptionRequestSchema);
