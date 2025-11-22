const jwt = require('jsonwebtoken');
const SubscriptionRequest = require('../models/SubscriptionRequest');
const Message = require('../models/Message');

const usersMap = new Map();

module.exports = async function socketHandler(socket, io) {
  try {
    const authHeader = socket.handshake.auth.token;
    if (!authHeader) {
      console.log('No token provided, disconnecting socket');
      return socket.disconnect(true);
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      console.log('Malformed token, disconnecting socket');
      return socket.disconnect(true);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    socket.user = {
      _id: decoded.id || decoded._id,
      role: decoded.role,
      email: decoded.email,
    };

    console.log(`✅ Socket connected: userId=${socket.user._id}`);

    usersMap.set(socket.user._id.toString(), socket.id);

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: userId=${socket.user._id}`);
      usersMap.delete(socket.user._id.toString());
    });

    // Handle sending messages
    socket.on('send-message', async ({ receiverId, text }) => {
      const senderId = socket.user._id.toString();

      const subscription = await SubscriptionRequest.findOne({
        user: { $in: [senderId, receiverId] },
        doctor: { $in: [senderId, receiverId] },
        status: 'accepted',
      });

      if (!subscription) {
        return socket.emit('error-message', 'You are not subscribed to this user.');
      }

      const participants = [senderId, receiverId].sort();
      const conversationId = `${participants[0]}_${participants[1]}`;

      const message = await Message.create({
        conversationId,
        sender: senderId,
        receiver: receiverId,
        text,
      });

      const messagePayload = {
        conversationId,
        senderId,
        receiverId,
        text,
        createdAt: message.createdAt,
        seen: false,
      };

      const receiverSocketId = usersMap.get(receiverId);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('receive-message', messagePayload);
      }

      socket.emit('message-sent', messagePayload);
    });

    // 🟢 Handle seen messages
    socket.on('mark-seen', async ({ withUserId }) => {
      const userId = socket.user._id.toString();
      const participants = [userId, withUserId].sort();
      const conversationId = `${participants[0]}_${participants[1]}`;

      try {
        const result = await Message.updateMany(
          {
            conversationId,
            receiver: userId,
            seen: false,
          },
          { $set: { seen: true } }
        );

        const senderSocketId = usersMap.get(withUserId);
        if (senderSocketId) {
          io.to(senderSocketId).emit('messages-seen', {
            conversationId,
            by: userId,
          });
        }
      } catch (err) {
        console.error('Failed to mark messages as seen:', err.message);
      }
    });

  } catch (err) {
    console.error('Socket auth error:', err.message);
    socket.disconnect(true);
  }
};
