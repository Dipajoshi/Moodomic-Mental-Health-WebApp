import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';
import LoginIllustration from '../assets/login-illustration.svg';
import { useAuth } from '../Context/AuthContext';
import { BACKEND_BASE_URL, GOOGLE_CLIENT_ID } from '../utils/config';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const { data } = await axios.post(`${BACKEND_BASE_URL}/api/auth/login`, {
        email,
        password,
      });

      const { token, user, message } = data;

      if (token && user) {
        // Store all response values in localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('message', message);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('id', user.id);
        localStorage.setItem('name', user.name);
        localStorage.setItem('email', user.email);
        localStorage.setItem('role', user.role);
        localStorage.setItem('profilePicture', user.profilePicture);


        login(token, user); // Still uses context
        redirectBasedOnRole(user.role);
      }
    } catch (error) {
      const message = error?.response?.data?.message || 'Login failed. Try again.';
      setErrorMsg(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async (credentialResponse) => {
    try {
      const { data } = await axios.post(`${BACKEND_BASE_URL}/api/auth/google`, {
        token: credentialResponse.credential,
      });

      const { token, user, message } = data;
      if (token && user) {
        localStorage.setItem('token', token);
        localStorage.setItem('message', message);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('id', user.id);
        localStorage.setItem('name', user.name);
        localStorage.setItem('email', user.email);
        localStorage.setItem('role', user.role);
        localStorage.setItem('profilePicture', user.profilePicture);

        login(token, user);
        redirectBasedOnRole(user.role);
      }
    } catch (error) {
      const message = error?.response?.data?.message || 'Google login failed.';
      setErrorMsg(message);
    }
  };

  const redirectBasedOnRole = (role) => {
    switch (role) {
      case 'admin':
        navigate('/admin/dashboard');
        break;
      case 'doctor':
        navigate('/doctor/dashboard');
        break;
      default:
        navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row justify-center">
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white px-8 py-16">
        <div className="max-w-md w-full">
          <h2 className="text-4xl font-bold text-[#24305E] mb-6">Welcome Back 👋</h2>
          <p className="text-lg text-gray-500 mb-8">
            Login to continue tracking your mood and mental health.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
                placeholder="you@example.com"
              />
            </div>
            <div className="relative">
              <label className="block text-sm text-gray-700 mb-2">Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
                placeholder="••••••••"
              />
              <div
                className="absolute right-3 top-10 cursor-pointer text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </div>
            </div>

            <div className="text-right">
              <Link
                to="/forget-password"
                className="text-sm text-[#24305E] hover:underline font-medium"
              >
                Forgot Password?
              </Link>
            </div>


            {errorMsg && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                <span className="block sm:inline">{errorMsg}</span>
              </div>
            )}


            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center bg-[#24305E] text-white py-3 rounded-lg transition ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#1f2c4e]'
                }`}
            >
              {isLoading && (
                <svg
                  className="animate-spin h-5 w-5 mr-2 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"
                  ></path>
                </svg>
              )}
              {isLoading ? 'Logging in...' : 'Log In'}
            </button>

            <p className="text-md text-gray-500 text-center">
              Don’t have an account?{' '}
              <Link to="/register" className="text-[#24305E] font-medium hover:underline">
                Register
              </Link>
            </p>

            <div className="mt-6 text-center">
              <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                <div className="mt-4 flex justify-center">
                  <GoogleLogin
                    onSuccess={handleGoogleSignIn}
                    onError={() => setErrorMsg('Google Sign-in failed')}
                  />
                </div>
              </GoogleOAuthProvider>
            </div>
          </form>
        </div>
      </div>

      <div className="w-full md:w-1/2 bg-[#F0F4F8] hidden md:flex items-center justify-center">
        <img
          src={LoginIllustration}
          alt="Login Illustration"
          className="w-full px-6"
        />
      </div>
    </div>
  );
};

export default LoginPage;
