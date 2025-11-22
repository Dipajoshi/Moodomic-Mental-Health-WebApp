import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { connectSocket } from '../socket/socket';
import { BACKEND_BASE_URL } from '../utils/config';
import Header from '../Components/Header';

const UserChatPage = () => {
  const navigate = useNavigate();


  const { doctorId } = useParams();
  const [doctorInfo, setDoctorInfo] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);
  const token = localStorage.getItem('token');

  // Decode userId from token
  const userId = JSON.parse(atob(token.split('.')[1]))?.id;

 const handleUnsubscribe = async () => {
  const confirmed = window.confirm('Are you sure you want to unsubscribe from this doctor?');
  if (!confirmed) return;

  try {
    await axios.delete(
      `${BACKEND_BASE_URL}/api/user-doctor/unsubscribe/${doctorId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert('Unsubscribed successfully');
    navigate('/doctors'); // Or wherever you want to redirect
  } catch (err) {
    console.error('Unsubscribe error:', err.response?.data || err.message);
    alert('Error unsubscribing. Please try again.');
  }
};



  useEffect(() => {
    // Fetch doctor info
    const fetchDoctorInfo = async () => {
      try {
        const { data } = await axios.get(
          `${BACKEND_BASE_URL}/api/auth/basic-info/${doctorId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setDoctorInfo(data);
      } catch (err) {
        console.error('Error fetching doctor info:', err);
      }
    };

    // Fetch user info from localStorage or fallback API call
    const fetchUserInfo = () => {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      if (storedUser) {
        setUserInfo(storedUser);
      } else {
        // Optionally fetch user info from API if not in localStorage
        axios
          .get(`${BACKEND_BASE_URL}/api/auth/basic-info/${userId}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((res) => setUserInfo(res.data))
          .catch(() => setUserInfo(null));
      }
    };

    if (doctorId && token) {
      fetchDoctorInfo();
      fetchUserInfo();
    }
  }, [doctorId, token, userId]);

  useEffect(() => {
    if (!doctorId) return;

    socketRef.current = connectSocket(token);
    fetchMessages();

    socketRef.current.emit('mark-seen', { withUserId: doctorId });

    socketRef.current.on('receive-message', (msg) => {
      if (msg.sender === doctorId) {
        setMessages((prev) => [...prev, msg]);
        socketRef.current.emit('mark-seen', { withUserId: doctorId });
      }
    });

    socketRef.current.on('messages-seen', ({ by }) => {
      if (by === doctorId) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.sender === userId ? { ...msg, seen: true } : msg
          )
        );
      }
    });

    return () => {
      socketRef.current.off('receive-message');
      socketRef.current.off('messages-seen');
    };
  }, [doctorId, userId, token]);

  const fetchMessages = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_BASE_URL}/api/messages/${doctorId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(data);
    } catch (err) {
      console.error('Error loading chat:', err);
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    socketRef.current.emit('send-message', {
      receiverId: doctorId,
      text: newMessage,
    });

    setMessages((prev) => [
      ...prev,
      {
        sender: userId,
        receiver: doctorId,
        text: newMessage,
        seen: false,
        createdAt: new Date().toISOString(),
        _id: Date.now().toString(), // temporary ID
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

  // Find last sent message id for "seen" indicator
  const lastSentMsgId = [...messages]
    .reverse()
    .find((m) => m.sender === userId)?._id;

  return (
    <div>
      <Header />
      <div className="min-h-screen pt-16 bg-gradient-to-br from-blue-100 via-white to-blue-50 ">
        <div className="max-w-7xl mx-auto mt-4">

          {/* ======= Details section ======= */}
          <div className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-md border border-gray-200 mb-8">
            {/* User greeting */}
            <div>
              <p className="text-lg text-gray-700">
                👋 Hello <span className="font-semibold text-blue-600">{userInfo?.name || 'User'}</span>.
              </p>
            </div>

            <div className="flex-1 border-l pl-6">
              <p className="text-xl font-semibold text-purple-700">
                Chat with Dr. {doctorInfo?.name || 'Doctor'}
              </p>
              {doctorInfo?.email && (
                <p className="text-sm text-gray-600">{doctorInfo.email}</p>
              )}
            </div>

            {doctorInfo?.profilePicture && (
              <img
                src={doctorInfo.profilePicture}
                alt={doctorInfo.name}
                className="w-16 h-16 rounded-full object-cover shadow-md"
              />
            )}

            {/* View Profile button */}
            <div className="ml-auto flex flex-col items-end gap-2">
              <button
                onClick={() => navigate(`/doctor-details/${doctorId}`)}
                className="text-blue-600 hover:text-blue-800 font-semibold underline"
                aria-label="View Doctor Profile"
              >
                View Profile
              </button>
              <button
                onClick={handleUnsubscribe}
                className="text-red-600 hover:text-red-800 text-sm font-semibold underline"
              >
                Unsubscribe
              </button>
            </div>

          </div>

          {/* ======= Chat section ======= */}
          <div className="bg-white shadow-xl rounded-xl overflow-hidden flex flex-col h-[75vh]">

            {/* Centered Doctor PP */}
            <div className="flex items-center pl-4 p-1 border-b bg-white">
              {doctorInfo?.profilePicture ? (
                <img
                  src={doctorInfo.profilePicture}
                  alt={doctorInfo.name}
                  className="w-20 h-20 rounded-full object-cover shadow-md"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-gray-300" />
              )}
            </div>

            {/* Chat messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
              {messages.map((msg, idx) => {
                const isSent = msg.sender === userId;
                const isLastSentMsg = isSent && msg._id === lastSentMsgId;

                return (
                  <div
                    key={msg._id || idx}
                    className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`px-5 py-3 rounded-3xl max-w-[80%] text-base shadow-md ${isSent
                        ? 'bg-blue-500 text-white rounded-br-none'
                        : 'bg-purple-300 text-gray-900 rounded-bl-none'
                        }`}
                    >
                      <p className="mb-1 whitespace-pre-wrap break-words">{msg.text}</p>
                      <div className="text-xs mt-1 flex justify-between items-center opacity-80">
                        <span className={isSent ? 'text-white/80' : 'text-gray-800'}>
                          {formatTime(msg.createdAt || msg.timestamp)}
                        </span>
                        {isLastSentMsg && msg.seen && (
                          <span className={`ml-3 ${isSent ? 'text-green-200' : 'text-green-600'}`}>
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

            {/* Input box */}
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
    </div>
  );

};

export default UserChatPage;
