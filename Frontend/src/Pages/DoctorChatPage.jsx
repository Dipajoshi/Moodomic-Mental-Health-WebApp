import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { connectSocket } from '../socket/socket';
import { BACKEND_BASE_URL } from '../utils/config';
import DoctorHeader from '../Components/Doctor/DoctorHeader';

const DoctorChatPage = () => {
  const { userId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);
  const token = localStorage.getItem('token');
  const doctorId = JSON.parse(atob(token.split('.')[1]))?.id;

  useEffect(() => {
    socketRef.current = connectSocket(token);
    fetchMessages();

    socketRef.current.emit('mark-seen', { withUserId: userId });

    socketRef.current.on('receive-message', (msg) => {
      if (msg.sender === userId) {
        setMessages((prev) => [...prev, msg]);
        socketRef.current.emit('mark-seen', { withUserId: userId });
      }
    });

    socketRef.current.on('messages-seen', ({ by }) => {
      if (by === userId) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.sender !== userId ? { ...msg, seen: true } : msg
          )
        );
      }
    });

    return () => {
      socketRef.current.off('receive-message');
      socketRef.current.off('messages-seen');
    };
  }, [userId]);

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

    socketRef.current.emit('send-message', {
      receiverId: userId,
      text: newMessage,
    });

    setMessages((prev) => [
      ...prev,
      {
        sender: doctorId,
        receiver: userId,
        text: newMessage,
        seen: false,
        createdAt: new Date().toISOString(),
        _id: Date.now().toString(), // temporary ID for local rendering
      },
    ]);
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

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50">
      <DoctorHeader />

      <div className="max-w-4xl mx-auto px-4 pt-24 pb-10">
        <h1 className="text-3xl font-semibold text-gray-800 mb-6">Chat with Patient</h1>

        <div className="flex flex-col bg-white shadow-xl rounded-xl overflow-hidden h-[75vh]">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
            {messages.map((msg, idx) => {
              const isSent = msg.sender !== userId;

              const lastSentMsgId = [...messages]
                .reverse()
                .find((m) => m.sender !== userId)?._id;

              const isLastSentMsg = isSent && msg._id === lastSentMsgId;

              return (
                <div
                  key={idx}
                  className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`px-5 py-3 rounded-3xl max-w-[80%] text-base shadow-md ${
                      isSent
                        ? 'bg-blue-500 text-white rounded-br-none'
                        : 'bg-purple-300 text-gray-900 rounded-bl-none'
                    }`}
                  >
                    <p className="mb-1">{msg.text}</p>
                    <div className="text-xs mt-1 flex justify-between items-center opacity-80">
                      <span className={isSent ? 'text-white/80' : 'text-gray-800'}>
                        {formatTime(msg.createdAt || msg.timestamp)}
                      </span>
                      {isLastSentMsg && msg.seen && (
                        <span
                          className={`ml-3 ${
                            isSent ? 'text-green-200' : 'text-green-600'
                          }`}
                        >
                          ✓✓ Seen
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t bg-white flex gap-2 items-center">
            <textarea
              rows={1}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 border border-gray-300 rounded-full px-5 py-3 text-base resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Type your message..."
            />
            <button
              onClick={sendMessage}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full text-base font-semibold transition"
            >
              Send ⬆️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorChatPage;
