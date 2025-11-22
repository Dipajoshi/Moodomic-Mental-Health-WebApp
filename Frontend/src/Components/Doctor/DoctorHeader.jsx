import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../../Context/AuthContext";
import { FiUser } from "react-icons/fi";

export default function DoctorHeader() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();

  const doctorProfile = JSON.parse(localStorage.getItem("doctor"));
  const profilePicture = doctorProfile?.profilePicture;

  return (
    <header className="bg-[#A8D0E6] shadow-md p-4 flex items-center justify-between w-full fixed h-[4rem] z-50 px-6 md:px-12">
      {/* Left: Logo */}
      <div className="text-2xl font-bold text-indigo-600">Moodomic</div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-10">
        <Link
          to="/doctor/dashboard"
          className={`hover:text-indigo-500 ${
            currentPath === "/doctor/dashboard" ? "border-b-2 border-indigo-600" : ""
          }`}
        >
          Dashboard
        </Link>
        <Link
          to="/doctor/patients-request"
          className={`hover:text-indigo-500 ${
            currentPath === "/doctor/patients-request" ? "border-b-2 border-indigo-600" : ""
          }`}
        >
          Requests
        </Link>
        <Link
          to="/doctor/patients"
          className={`hover:text-indigo-500 ${
            currentPath === "/doctor/patients" ? "border-b-2 border-indigo-600" : ""
          }`}
        >
          Patients
        </Link>
        <Link
          to="/doctor/messages"
          className={`hover:text-indigo-500 ${
            currentPath === "/doctor/messages" ? "border-b-2 border-indigo-600" : ""
          }`}
        >
          Messages
        </Link>

        {/* Profile dropdown */}
        {isAuthenticated && (
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center space-x-2 text-gray-800 hover:text-indigo-600 focus:outline-none"
            >
              {profilePicture ? (
                <img
                  src={profilePicture}
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <FiUser className="w-7 h-7" />
              )}
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-md py-2 z-50">
                <Link
                  to="/doctor/profile"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Profile
                </Link>
                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="flex gap-8 md:hidden">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-800"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {isAuthenticated && (
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center space-x-2 text-gray-800 hover:text-indigo-600 focus:outline-none"
            >
              {profilePicture ? (
                <img
                  src={profilePicture}
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <FiUser className="w-7 h-7" />
              )}
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-md py-2 z-50">
                <Link
                  to="/doctor/profile"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Profile
                </Link>
                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed top-16 left-0 w-64 h-full bg-white shadow-lg border-l p-6 space-y-4 z-50 transition-all duration-300 md:hidden">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Menu</h2>
            <button onClick={() => setMobileMenuOpen(false)}>
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col gap-4">
            <Link to="/doctor/dashboard" onClick={() => setMobileMenuOpen(false)}>
              Dashboard
            </Link>
            <Link to="/doctor/appointments" onClick={() => setMobileMenuOpen(false)}>
              Appointments
            </Link>
            <Link to="/doctor/patients" onClick={() => setMobileMenuOpen(false)}>
              Patients
            </Link>
            <Link to="/doctor/messages" onClick={() => setMobileMenuOpen(false)}>
              Messages
            </Link>
          </div>
          <button
            onClick={() => {
              logout();
              setMobileMenuOpen(false);
            }}
            className="text-left text-red-500 w-fit"
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
}
