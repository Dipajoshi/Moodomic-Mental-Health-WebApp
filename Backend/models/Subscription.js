const mongoose = require('mongoose');
// so far i have made the mood tracker of user , users profile , user can make journel , ai chatbot , now i need suggestion that do we track the users chat history 
const subscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', 
      required: true,
    },
    conversationId: {
      type: String,
      required: true,
    },
    allowMoodTracking: {
      type: Boolean,
      default: false,
    },
    allowJournalAccess: {
      type: Boolean,
      default: false,
    },
    allowCalls: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['active', 'pending', 'revoked'],
      default: 'pending',
    },
    subscribedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Subscription', subscriptionSchema);