import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact Form Data:', formData);
    alert('Thank you for contacting us!');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-8 bg-gray-100 shadow-lg rounded-lg">
      <div>
        <label htmlFor="name" className="block text-lg font-semibold text-gray-700">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 border-2 rounded-lg focus:ring focus:ring-blue-300"
          placeholder="Your full name"
          required
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-lg font-semibold text-gray-700">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 border-2 rounded-lg focus:ring focus:ring-blue-300"
          placeholder="Your email address"
          required
        />
      </div>
      <div>
        <label htmlFor="subject" className="block text-lg font-semibold text-gray-700">Subject</label>
        <input
          type="text"
          name="subject"
          id="subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full p-3 border-2 rounded-lg focus:ring focus:ring-blue-300"
          placeholder="Subject of your message"
          required
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-lg font-semibold text-gray-700">Message</label>
        <textarea
          name="message"
          id="message"
          value={formData.message}
          onChange={handleChange}
          className="w-full p-3 border-2 rounded-lg focus:ring focus:ring-blue-300"
          placeholder="Your message"
          rows="4"
          required
        />
      </div>
      <div className="flex justify-center">
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Send Message
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
