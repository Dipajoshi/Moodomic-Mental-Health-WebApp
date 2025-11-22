import { useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../Context/AuthContext";
import { FiUser } from "react-icons/fi";

export default function Header() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();

  const userProfile = JSON.parse(localStorage.getItem("user"));
  const profilePicture = userProfile?.profilePicture;

  return (
    <header className="bg-[#A8D0E6] shadow-md p-4 flex items-center justify-between w-full fixed h-[4rem] z-50 px-6 md:px-12">
      <div className="text-2xl font-bold text-indigo-600">Moodomic</div>

      <div className="hidden md:flex items-center space-x-10">
        <Link
          to="/"
          className={`hover:text-indigo-500 ${currentPath === "/" ? "border-b-2 border-indigo-600 " : ""}`}  >
          Home
        </Link>
        <Link
          to="/chatbot"
          className={`hover:text-indigo-500 ${currentPath === "/chatbot" ? "border-b-2 border-indigo-600 " : ""}`} >
          Chatbot
        </Link>
        <Link
          to="/doctor"
          className={`hover:text-indigo-500 ${currentPath === "/doctor" ? "border-b-2 border-indigo-600 " : ""}`} >
          Doctor
        </Link>
        <Link
          to="/mood-tracker"
          className={`hover:text-indigo-500 ${currentPath === "/mood-tracker" ? "border-b-2 border-indigo-600 " : ""}`}   >
          Mood Tracker
        </Link>

        {isAuthenticated && (
          <div className="relative" >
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
                <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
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

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-gray-800"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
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
          <div className="relative" >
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
                <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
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

      {/* Sidebar menus remain unchanged */}
      {sidebarOpen && (
        <div className="fixed top-16 left-0 w-56 h-full bg-white shadow-lg border-r p-6 space-y-4 z-40 hidden md:block">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">More Sections</h2>
          <div className="flex flex-col gap-6">
            <Link
              to="/profile"
              className={`hover:text-indigo-500 ${currentPath === "/profile" ? "border-b-2 border-indigo-600" : ""} w-fit`}
            >
              Profile
            </Link>
            <Link
              to="/contact"
              className={`hover:text-indigo-500 ${currentPath === "/contact" ? "border-b-2 border-indigo-600" : ""} w-fit`}
            >
              Contact Us
            </Link>
            <Link
              to="/about-us"
              className={`hover:text-indigo-500 ${currentPath === "/about-us" ? "border-b-2 border-indigo-600" : ""} w-fit`}
            >
              About Us
            </Link>
            <Link
              to="/settings"
              className={`hover:text-indigo-500 ${currentPath === "/settings" ? "border-b-2 border-indigo-600" : ""} w-fit`}
            >
              Settings
            </Link>
            <Link
              to="/resources"
              className={`hover:text-indigo-500 ${currentPath === "/resources" ? "border-b-2 border-indigo-600" : ""} w-fit`}
            >
              Resources
            </Link>
            <Link
              to="/faq"
              className={`hover:text-indigo-500 ${currentPath === "/faq" ? "border-b-2 border-indigo-600" : ""} w-fit`}
            >
              Help & FAQ
            </Link>
            <button
              onClick={logout}
              className="text-left w-fit hover:text-red-500"
            >
              Logout
            </button>
          </div>
        </div>
      )}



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
            <Link to="/" className={`hover:text-indigo-500 ${currentPath === "/" ? "border-b-2 border-indigo-600" : ""} w-fit`} onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/chatbot" className={`hover:text-indigo-500 ${currentPath === "/chatbot" ? "border-b-2 border-indigo-600" : ""} w-fit`} onClick={() => setMobileMenuOpen(false)}>Chatbot</Link>
            <Link to="/doctor" className={`hover:text-indigo-500 ${currentPath === "/doctor" ? "border-b-2 border-indigo-600" : ""} w-fit`} onClick={() => setMobileMenuOpen(false)}>Doctor</Link>
            <Link to="/mood-tracker" className={`hover:text-indigo-500 ${currentPath === "/mood-tracker" ? "border-b-2 border-indigo-600" : ""} w-fit`} onClick={() => setMobileMenuOpen(false)}>Mood Tracker</Link>
            <Link to="/profile" className={`hover:text-indigo-500 ${currentPath === "/profile" ? "border-b-2 border-indigo-600" : ""} w-fit`} onClick={() => setMobileMenuOpen(false)}>Profile</Link>
            <Link to="/contact" className={`hover:text-indigo-500 ${currentPath === "/contact" ? "border-b-2 border-indigo-600" : ""} w-fit`} onClick={() => setMobileMenuOpen(false)}>Contact Us</Link>
            <Link to="/about-us" className={`hover:text-indigo-500 ${currentPath === "/about-us" ? "border-b-2 border-indigo-600" : ""} w-fit`} onClick={() => setMobileMenuOpen(false)}>About Us</Link>
            <Link to="/settings" className={`hover:text-indigo-500 ${currentPath === "/settings" ? "border-b-2 border-indigo-600" : ""} w-fit`} onClick={() => setMobileMenuOpen(false)}>Settings</Link>
            <Link to="/resources" className={`hover:text-indigo-500 ${currentPath === "/resources" ? "border-b-2 border-indigo-600" : ""} w-fit`} onClick={() => setMobileMenuOpen(false)}>Resources</Link>
            <Link to="/faq" className={`hover:text-indigo-500 ${currentPath === "/faq" ? "border-b-2 border-indigo-600" : ""} w-fit`} onClick={() => setMobileMenuOpen(false)}>Help & FAQ</Link>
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