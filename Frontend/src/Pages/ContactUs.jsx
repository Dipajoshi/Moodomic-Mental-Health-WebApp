import React, { useState } from 'react';
import axios from 'axios';
import ContactIllustration from '../assets/contact-illustration.svg';
import Header from '../Components/Header';
import { BACKEND_BASE_URL } from '../utils/config';
import { useAuth } from '../Context/AuthContext';

const ContactPage = () => {
  const { user, role, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      alert('You must be logged in to send a message!');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('token');

      const res = await axios.post(
        `${BACKEND_BASE_URL}/api/contact-us/create-message`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message || 'Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.error || 'Failed to send message. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <div className="max-h-[90vh] flex flex-col md:flex-row justify-center">
        <div className="w-full md:w-1/2 mt-[6rem] flex items-center justify-center bg-white px-8">
          <div className="max-w-md w-full">
            <h2 className="text-4xl font-bold text-[#24305E] mb-6">Get in Touch ✉️</h2>
            <p className="text-lg text-gray-500 mb-8">
              Have questions or feedback? We'd love to hear from you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A8D0E6]"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#24305E] text-white py-3 rounded-lg hover:bg-[#1f2c4e] transition"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        <div className="w-full md:w-1/2 bg-[#F0F4F8] hidden md:flex items-center justify-center">
          <img src={ContactIllustration} alt="Contact Illustration" className="w-full px-6" />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
