import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { connectSocket } from '../../socket/socket';
import { BACKEND_BASE_URL } from '../../utils/config';

const ChatWindow = ({ userId }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);
  const token = localStorage.getItem('token');

  // Extract current user ID from JWT
  const currentUserId = JSON.parse(atob(token.split('.')[1]))?.id;

  // Helper to extract senderId in any format
  const getSenderId = (msg) => {
    if (msg.senderId) return msg.senderId;
    if (msg.sender?._id) return msg.sender._id;
    if (msg.sender) return msg.sender;
    return null;
  };

  useEffect(() => {
    if (!userId) return;

    socketRef.current = connectSocket(token);
    fetchMessages();

    socketRef.current.emit('mark-seen', { withUserId: userId });

    socketRef.current.on('receive-message', (msg) => {
      const sender = getSenderId(msg);
      if (String(sender) === String(userId)) {
        setMessages((prev) => [...prev, msg]);
        socketRef.current.emit('mark-seen', { withUserId: userId });
      }
    });

    socketRef.current.on('messages-seen', ({ by }) => {
      if (String(by) === String(userId)) {
        setMessages((prev) =>
          prev.map((msg) =>
            String(getSenderId(msg)) === String(currentUserId)
              ? { ...msg, seen: true }
              : msg
          )
        );
      }
    });

    return () => {
      socketRef.current.off('receive-message');
      socketRef.current.off('messages-seen');
    };
  }, [userId, currentUserId, token]);

  const fetchMessages = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_BASE_URL}/api/messages/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(data);
    } catch (err) {
      console.error('Error loading messages:', err);
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const newMsg = {
      senderId: currentUserId,
      receiverId: userId,
      text: newMessage,
      seen: false,
      createdAt: new Date().toISOString(),
      _id: Date.now().toString(), // temporary ID
    };

    socketRef.current.emit('send-message', {
      receiverId: userId,
      text: newMessage,
    });

    setMessages((prev) => [...prev, newMsg]);
    setNewMessage('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Find last sent message (from current user)
  const lastSentMsgId = [...messages]
    .reverse()
    .find((msg) => String(getSenderId(msg)) === String(currentUserId))?._id;

  if (!userId) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400 text-xl">
        Start chatting by selecting a patient
      </div>
    );
  }

  return (
    <div className="p-4 h-full flex flex-col">
      <div className="flex-1 overflow-y-auto border p-3 rounded bg-gray-50 space-y-4">
        {messages.map((msg, idx) => {
          const sender = getSenderId(msg);
          const isSent = String(sender) === String(currentUserId);
          const isLastSentMsg = isSent && msg._id === lastSentMsgId;

          return (
            <div
              key={msg._id || idx}
              className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`px-5 py-3 rounded-3xl max-w-[80%] shadow-md whitespace-pre-wrap text-base ${
                  isSent
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-purple-300 text-gray-900 rounded-bl-none'
                }`}
              >
                <p className="mb-1">{msg.text}</p>
                <div className="text-xs flex justify-between items-center opacity-80">
                  <span>
                    {new Date(msg.createdAt || msg.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  {isLastSentMsg && msg.seen && (
                    <span className={`${isSent ? 'text-green-200' : 'text-green-600'} ml-3`}>
                      ✓✓ 
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>
      <div className="mt-3 flex gap-2">
        <textarea
          rows={1}
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 border border-gray-300 rounded-full px-5 py-3 text-base resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 rounded disabled:bg-gray-300"
          disabled={!newMessage.trim()}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
