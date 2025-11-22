import React from 'react';
import { useNavigate } from 'react-router-dom';

const DoctorCard = ({
  doctor,
  onSubscribe,
  disabled = false,
  buttonText = 'Subscribe',
  buttonColor = 'blue',
  showChat = false,
  showChatOnly = false,   // 👈 New prop
  clickToProfile = false,
}) => {
  const navigate = useNavigate();
  const userId = doctor?.userId?._id || doctor?._id;
  const name = doctor?.name || doctor?.userId?.name;
  const email = doctor?.email || doctor?.userId?.email;
  const profilePicture = doctor?.profilePicture || doctor?.userId?.profilePicture;

  const getButtonColor = () => {
    if (disabled) return 'bg-gray-400 cursor-not-allowed';
    switch (buttonColor) {
      case 'red':
        return 'bg-red-600 hover:bg-red-700';
      case 'yellow':
        return 'bg-yellow-600 hover:bg-yellow-700';
      case 'blue':
      default:
        return 'bg-blue-500 hover:bg-blue-600';
    }
  };

  const handleCardClick = () => {
    if (clickToProfile) {
      navigate(`/doctor-details/${userId}`);
    } else if (showChat || showChatOnly) {
      navigate(`/user/chat/${userId}`);
    }
  };

  return (
    <div
      className={`border p-4 rounded-lg shadow-sm bg-white hover:shadow-md transition cursor-pointer`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleCardClick();
        }
      }}
    >
      <div className="flex items-center gap-4">
        <img
          src={profilePicture || '/default-profile.png'}
          alt={name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-gray-600 text-sm">{email}</p>
        </div>
      </div>

      {/* Show buttons only if not in "chat-only" mode */}
      {!showChatOnly && (
        <>
          {/* Subscribe/Unsubscribe Button */}
          {onSubscribe && (
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevent card click
                onSubscribe(userId);
              }}
              disabled={disabled}
              className={`mt-4 w-full py-2 px-4 rounded text-white transition ${getButtonColor()}`}
            >
              {disabled ? 'Requested' : buttonText}
            </button>
          )}

          {/* Optional Chat Button */}
          {showChat && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/user/chat/${userId}`);
              }}
              className="mt-2 w-full py-2 px-4 rounded bg-green-500 hover:bg-green-600 text-white transition"
            >
              Chat
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default DoctorCard;
