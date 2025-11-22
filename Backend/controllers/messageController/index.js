const Message = require('../../models/Message');

const getMessagesBetweenUsers = async (req, res) => {
  const userId = req.user._id.toString();
  const otherUserId = req.params.otherUserId.toString();
  const limit = parseInt(req.query.limit) || 20;
  const before = req.query.before;

  const participants = [userId, otherUserId].sort();
  const conversationId = `${participants[0]}_${participants[1]}`;

  const query = { conversationId };
  if (before) query.createdAt = { $lt: new Date(before) };

  try {
    const messages = await Message.find(query)
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json(messages.reverse());
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Server error while fetching messages' });
  }
};


module.exports = {
  getMessagesBetweenUsers,
};
