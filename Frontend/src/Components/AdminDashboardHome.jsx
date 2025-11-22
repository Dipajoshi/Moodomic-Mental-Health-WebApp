import React, { useState, useEffect } from "react";
import { BACKEND_BASE_URL } from '../utils/config';

import axios from "axios";
import {
  FaUserFriends,
  FaUserMd,
  FaClock,
  FaBookOpen,
  FaBullhorn,
} from "react-icons/fa";

const DashboardHome = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(`${BACKEND_BASE_URL}/api/admin/dashboard`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setStats(response.data);
        console.log(response)
      } catch (err) {
        console.error(err);
        setError(
          err.response?.data?.message || "Failed to fetch dashboard data"
        );
      }
    };

    fetchStats();
  }, []);

  const AnimatedNumber = ({ value }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const end = value;
      if (start === end) return;

      const totalDuration = 1500;
      const incrementTime = 30;
      const increment = end / (totalDuration / incrementTime);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCount(Math.floor(start));
      }, incrementTime);

      return () => clearInterval(timer);
    }, [value]);

    return <span>{count}</span>;
  };

  const cards = stats
    ? [
        {
          label: "Total Users",
          value: stats.users.total,
          icon: <FaUserFriends size={50} />,
          gradient: "from-blue-400 to-blue-600",
        },
        {
          label: "Verified Users",
          value: stats.users.verified,
          icon: <FaUserFriends size={50} />,
          gradient: "from-blue-300 to-blue-500",
        },
        {
          label: "Unverified Users",
          value: stats.users.unverified,
          icon: <FaClock size={50} />,
          gradient: "from-yellow-400 to-yellow-600",
        },
        {
          label: "Total Doctors",
          value: stats.doctors.total,
          icon: <FaUserMd size={50} />,
          gradient: "from-green-400 to-green-600",
        },
        {
          label: "Verified Doctors",
          value: stats.doctors.verified,
          icon: <FaUserMd size={50} />,
          gradient: "from-green-300 to-green-500",
        },
        {
          label: "Unverified Doctors",
          value: stats.doctors.unverified,
          icon: <FaClock size={50} />,
          gradient: "from-yellow-300 to-yellow-500",
        },
        {
          label: "Total Admins",
          value: stats.admins.total,
          icon: <FaUserFriends size={50} />,
          gradient: "from-red-400 to-red-600",
        },
        {
          label: "Total Journals",
          value: stats.content.journals,
          icon: <FaBookOpen size={50} />,
          gradient: "from-purple-400 to-purple-600",
        },
        {
          label: "Mood Entries",
          value: stats.content.moodEntries,
          icon: <FaBookOpen size={50} />,
          gradient: "from-indigo-400 to-indigo-600",
        },
        {
          label: "Testimonials",
          value: stats.content.testimonials,
          icon: <FaBullhorn size={50} />,
          gradient: "from-pink-400 to-pink-600",
        },
      ]
    : [];

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {error && (
        <div className="col-span-full text-red-600 font-semibold">{error}</div>
      )}

      {!stats && !error && (
        <div className="col-span-full text-center text-gray-600 font-semibold">
          Loading dashboard stats...
        </div>
      )}

      {stats &&
        cards.map((item, idx) => (
          <div
            key={idx}
            className={`rounded-2xl bg-gradient-to-br ${item.gradient} shadow-xl p-8 flex flex-col items-center justify-center transform transition duration-300 hover:scale-105 hover:shadow-2xl`}
          >
            {item.icon}
            <h2 className="text-2xl font-bold text-white mt-4">{item.label}</h2>
            <p className="text-5xl font-extrabold text-white mt-2">
              <AnimatedNumber value={item.value} />
            </p>
            <p className="text-white mt-1 opacity-80 text-sm">
              Updated recently
            </p>
          </div>
        ))}
    </div>
  );
};

export default DashboardHome;
