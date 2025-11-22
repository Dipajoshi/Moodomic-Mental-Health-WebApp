import React, { useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../utils/config';
import { Link } from 'react-router-dom';
import ForgotPasswordIllustration from '../assets/forgot-password.svg';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
 
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setMessage('');
    setErrorMsg('');
    setIsLoading(true);

    try {
      const { data } = await axios.post(`${BACKEND_BASE_URL}/api/auth/forgot-password`, {
        email,
      });

      setMessage(data.message);
      setEmail('');
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        'Something went wrong. Please try again.';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center">
      <div className="w-full md:w-1/2 flex items-center justify-center px-8 py-16">
        <div className="max-w-md w-full">
          <h2 className="text-3xl font-bold text-[#24305E] mb-6">Forgot Your Password?</h2>
          <p className="text-md text-gray-500 mb-6">
            Enter your email and we’ll send you a reset link.
          </p>

          <form onSubmit={handleForgotPassword} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
              />
            </div>

            {message && <p className="text-green-600 text-sm text-center">{message}</p>}
            {errorMsg && <p className="text-red-500 text-sm text-center">{errorMsg}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full bg-[#24305E] text-white py-3 rounded-lg transition ${
                isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#1f2c4e]'
              }`}
            >
              {isLoading ? 'Sending...' : 'Send Reset Link'}
            </button>

            <p className="text-center text-sm mt-3">
              Back to{' '}
              <Link to="/login" className="text-[#24305E] hover:underline font-medium">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>

      <div className="hidden  md:flex w-full md:w-1/2 items-center justify-center bg-[#F0F4F8]">
        <img src={ForgotPasswordIllustration} alt="Forgot Password" className="w-full px-6" />
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
