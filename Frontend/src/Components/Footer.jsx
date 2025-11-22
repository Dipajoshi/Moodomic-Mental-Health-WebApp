import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom'; 

const Footer = () => {
  return (
    <footer className="bg-[#24305E] text-white px-6 py-12 mt-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        
        <div>
          <h2 className="text-3xl font-semibold mb-2">MoodoMic</h2>
          <p className="text-gray-300">
            Your AI companion for mental well-being. <br className="hidden sm:inline" /> Talk. Heal. Grow.
          </p>
        </div>

        <div className="flex flex-col items-center">
          <h3 className="text-3xl font-semibold mb-3">Connect</h3>
          <div className="flex space-x-5 justify-center">
            <a href="#" className="hover:text-[#A8D0E6]" aria-label="Facebook"><FaFacebookF size={26} /></a>
            <a href="#" className="hover:text-[#A8D0E6]" aria-label="Instagram"><FaInstagram size={26} /></a>
            <a href="#" className="hover:text-[#A8D0E6]" aria-label="Twitter"><FaTwitter size={26} /></a>
            <a href="mailto:hello@moodate.app" className="hover:text-[#A8D0E6]" aria-label="Email"><FaEnvelope size={26} /></a>
          </div>
        </div>

        <div className="md:text-right">
          <h3 className="text-3xl font-semibold mb-3">Explore</h3>
          <div className="flex flex-col space-y-2 items-center md:items-end">
            <Link to="/about-us" className="text-gray-300 hover:text-white">About Us</Link>
            <Link to="/contact" className="text-gray-300 hover:text-white">Contact</Link>
            <Link to="/privacy" className="text-gray-300 hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-600 mt-10 pt-6 text-center text-sm md:text-base text-gray-400">
        &copy; {new Date().getFullYear()} Moodate. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
