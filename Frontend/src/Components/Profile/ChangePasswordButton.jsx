import React, { useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../../utils/config';

const ChangePasswordButton = ({ email }) => {
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!email) return setErrorMsg('Email not available');

    setMessage('');
    setErrorMsg('');
    setIsLoading(true);
 
    try {
      const { data } = await axios.post(`${BACKEND_BASE_URL}/api/auth/forgot-password`, {
        email,
      });
      setMessage(data.message || 'Reset link sent to your email');
    } catch (error) {
      const msg = error?.response?.data?.message || 'Failed to send reset link';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-4 text-center">
      <button
        onClick={handleChangePassword}
        disabled={isLoading}
        className={`bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition ${
          isLoading ? 'opacity-70 cursor-not-allowed' : ''
        }`}
      >
        {isLoading ? 'Sending Link...' : 'Change Password'}
      </button>

      {message && <p className="mt-2 text-green-600 text-sm">{message}</p>}
      {errorMsg && <p className="mt-2 text-red-500 text-sm">{errorMsg}</p>}
    </div>
  );
};

export default ChangePasswordButton;
