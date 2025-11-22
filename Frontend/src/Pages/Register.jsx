import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import RegisterIllustration from '../assets/register-illustration.svg';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { BACKEND_BASE_URL, GOOGLE_CLIENT_ID } from '../utils/config';
import { useAuth } from '../Context/AuthContext';
import axios from 'axios';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
    } catch (err) {
      const message = err?.response?.data?.message || 'Google sign-in failed.';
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (password !== confirmPassword) {
      setErrorMsg("Passwords don't match");
      return;
    }

    try {
      const { data } = await axios.post(`${BACKEND_BASE_URL}/api/auth/register`, {
        name,
        email,
        password,
      });

      if (data.success) {
        navigate('/login');
      } else {
        setErrorMsg(data.message || 'Registration failed.');
      }
    } catch (error) {
      const message = error?.response?.data?.message || 'Something went wrong.';
      setErrorMsg(message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white px-8 py-4">
        <div className="max-w-md w-full">
          <h2 className="text-3xl font-bold text-[#24305E] mb-6">Create an Account 🚀</h2>
          <p className="text-sm text-gray-500 mb-8">Start your mental wellness journey with MoodMate.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
                placeholder="Your Name"
              />
            </div>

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

            <div className="relative">
              <label className="block text-sm text-gray-700 mb-2">Confirm Password</label>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
                placeholder="••••••••"
              />
              <div
                className="absolute right-3 top-10 cursor-pointer text-gray-500"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </div>
            </div>

            {errorMsg && (
              <p className="text-red-500 text-sm text-center -mt-2">{errorMsg}</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#24305E] text-white py-3 rounded-lg hover:bg-[#1f2c4e] transition"
            >
              Register
            </button>

            <p className="text-sm text-gray-500 text-center">
              Already have an account?{' '}
              <Link to="/login" className="text-[#24305E] font-medium hover:underline">
                Log In
              </Link>
            </p>

            <div className="mt-6 text-center">
              <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                <div className="mt-4 flex justify-center">
                  <GoogleLogin
                    onSuccess={handleGoogleSignIn}
                    onError={() => console.log("Google Sign-up failed")}
                  />
                </div>
              </GoogleOAuthProvider>
            </div>
          </form>
          <div className="text-center mt-4">
            <p className="text-xl text-gray-700">
              Want to offer help?{' '}
              <Link to="/register-doctor" className="text-[#e33558] font-medium hover:underline">
                Register as Doctor
              </Link>
            </p>
          </div>

        </div>
      </div>

      <div className="w-full md:w-1/2 bg-[#F0F4F8] hidden md:flex items-center justify-center">
        <img
          src={RegisterIllustration}
          alt="Register Illustration"
          className="w-full px-6"
        />
      </div>
    </div>
  );
};

export default RegisterPage;
