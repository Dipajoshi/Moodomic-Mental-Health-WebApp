import { useState } from 'react';
import axios from 'axios';
import { BACKEND_BASE_URL } from '../utils/config';
import Header from '../Components/Header'


const TestimonialForm = () => {
  const [rating, setRating] = useState(5);
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token'); // Adjust if you store it differently

      const res = await axios.post(
        `${BACKEND_BASE_URL}/api/testimonials`,
        {
          rating,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      alert(res.data.message || 'Testimonial submitted!');
      setRating(5);
      setDescription('');
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <>
    <Header />
    <div className="max-w-xl mx-auto pt-32 p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-semibold text-center text-indigo-600 mb-4">
        Share Your Experience
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Rating (1 to 5)</label>
          <select
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:border-indigo-500"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            required
          >
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Your Feedback</label>
          <textarea
            rows="4"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:border-indigo-500"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write about your experience..."
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
        >
          Submit Testimonial
        </button>
      </form>
    </div>
    </>
  );
};



export default TestimonialForm;
