import { useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import logo from '../assets/logo.png';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../utils/config';
import { useAuth } from '../Context/AuthContext';
import { FaUserCircle } from 'react-icons/fa';
import { IoIosArrowDown } from 'react-icons/io';


const AdminHeader = () => {
  const location = useLocation();
  const { logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const dropdownRef = useRef(null);

  const currentAdmin = JSON.parse(localStorage.getItem('user'));
  const adminName = currentAdmin?.name || 'Admin';
  const adminEmail = currentAdmin?.email;

  const pageTitles = {
    '/admin/dashboard': 'Dashboard',
    '/admin/manage-admin': 'Manage Admin',
    '/admin/manage-users': 'Manage Users',
    '/admin/manage-doctors': 'Manage Doctors',
    '/admin/announcements': 'Announcements',
    '/admin/settings': 'Settings',
  };

  const pageTitle = pageTitles[location.pathname] || 'Admin';

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
    setMessage('');
    setErrorMsg('');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChangePassword = async () => {
    if (!adminEmail) {
      setErrorMsg('Email not available');
      return;
    }

    setMessage('');
    setErrorMsg('');
    setIsLoading(true);

    try {
      const { data } = await axios.post(`${BACKEND_BASE_URL}/api/auth/forgot-password`, {
        email: adminEmail,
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
    <header className="flex fixed items-center justify-between px-4 w-full h-[4.5rem] z-10 py-3 shadow-md bg-white">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img src={logo} alt="Logo" className="w-10 h-10 md:w-12 md:h-12" />
        <span className="font-bold text-lg md:text-xl">MoodMate</span>
      </div>

      {/* Page Title */}
      <div className="font-semibold text-base md:text-lg text-center flex-1">
        {pageTitle}
      </div>

 {/* Admin Name + Dropdown */}
<div className="relative" ref={dropdownRef}>
  <button
    onClick={toggleDropdown}
    className="flex items-center space-x-2 text-sm md:text-base font-medium text-gray-800 bg-white hover:bg-gray-100 px-4 py-2 border border-gray-300 rounded-full shadow-sm transition"
  >
    <FaUserCircle className="text-blue-500" size={18} />
    <span>{adminName}</span>
    <IoIosArrowDown size={18} />
  </button>

  {isDropdownOpen && (
    <div className="absolute right-0 mt-2 bg-white border rounded-xl shadow-lg w-48 text-sm z-50 py-2">
      <button
        onClick={handleChangePassword}
        className="w-full text-left px-4 py-2 hover:bg-blue-50 transition text-gray-700"
        disabled={isLoading}
      >
        {isLoading ? 'Sending Link...' : '🔒 Change Password'}
      </button>

      <button
        onClick={logout}
        className="w-full text-left px-4  py-2 hover:bg-red-50 transition text-gray-700  "
      >
        🚪 Logout
      </button>

      {message && (
        <p className="text-green-600 text-sm px-4 pt-2">{message}</p>
      )}
      {errorMsg && (
        <p className="text-red-500 text-xs px-4 pt-2">{errorMsg}</p>
      )}
    </div>
  )}
</div>

    </header>
  );
};

export default AdminHeader;
