import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { BACKEND_BASE_URL } from '../../utils/config';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

dayjs.extend(relativeTime);

const TestimonialSection = () => {
  const [testimonials, setTestimonials] = useState([]);
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await axios.get(`${BACKEND_BASE_URL}/api/testimonials`);
        setTestimonials(res.data || []);
        console.log(res.data);
      } catch (err) {
        console.error('Error fetching testimonials:', err);
      }
    };

    fetchTestimonials();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth);
    };

    if (scrollRef.current) {
      handleScroll(); // Initial check
      scrollRef.current.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (scrollRef.current) {
        scrollRef.current.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const renderStars = (rating) => (
    <div className="flex justify-center mb-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
          ★
        </span>
      ))}
    </div>
  );

  return (
    <section className="py-16 px-4 bg-[#F1F7FB] relative">
      <h2 className="text-3xl font-semibold text-center text-[#24305E] mb-8">
        What Our Users Say
      </h2>

      {showLeftArrow && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 z-10"
        >
          <FaArrowLeft size={20} />
        </button>
      )}
      {showRightArrow && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 z-10"
        >
          <FaArrowRight size={20} />
        </button>
      )}

      <div ref={scrollRef} className="flex overflow-x-auto gap-4 px-2 hide-scrollbar scroll-smooth">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial._id}
            className="flex-shrink-0 w-[20rem] min-h-[25rem] bg-white rounded-lg shadow-lg overflow-hidden flex flex-col"
          >
            <div className="flex justify-center p-4">
              {testimonial.user?.profilePicture ? (
                <img
                  src={testimonial.user.profilePicture}
                  alt={testimonial.user.name || 'User'}
                  className="w-[10rem] h-[10rem] rounded-full border-4 border-[#A8D0E6] shadow-lg object-cover"
                />
              ) : (
                <div className="w-[10rem] h-[10rem] rounded-full border-4 border-[#A8D0E6] shadow-lg flex items-center justify-center bg-[#A8D0E6] text-white text-8xl">
                  <span>👤</span>
                </div>
              )}
            </div>

            <div className="p-4 text-center flex-grow">
              <p className="font-semibold text-[#24305E] text-xl">
                {testimonial.user.name}
              </p>
              {renderStars(testimonial.rating)}
              <p className="text-lg text-[#24305E] italic line-clamp-5">
                "{testimonial.description}"
              </p>
              <p className="text-sm text-gray-500 mt-2">{dayjs(testimonial.createdAt).fromNow()}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-lg text-[#24305E]">
          Want to be a part of our happy users?{' '}
          <Link to="/testimonial-form" className="text-[#5dabd4] hover:underline">
            Submit your testimonial
          </Link>
        </p>
      </div>
    </section>
  );
};

export default TestimonialSection;
