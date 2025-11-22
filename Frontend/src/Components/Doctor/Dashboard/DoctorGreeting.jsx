import { useState, useEffect } from "react";
import { FiUser } from "react-icons/fi";

export default function DoctorGreeting() {
  const [currentDate, setCurrentDate] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [doctorName, setDoctorName] = useState("Doctor");
  const [profilePicture, setProfilePicture] = useState(null);

  useEffect(() => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
    setCurrentDate(formattedDate);

    const storedDoctor = localStorage.getItem("user");
    if (storedDoctor) {
      try {
        const parsed = JSON.parse(storedDoctor);
        setDoctorName(parsed.name || "Doctor");
        setProfilePicture(parsed.profilePicture || null);
      } catch (err) {
        console.error("Failed to parse doctor data:", err);
      }
    }
  }, []);

  return (
    <div className="md:mx-20 bg-gradient-to-r from-indigo-200 via-white to-indigo-200 shadow-lg rounded-4xl p-10 flex flex-col md:flex-row justify-center items-center gap-12 md:gap-64">
      {/* Left Content */}
      <div className="flex flex-col gap-8 max-w-xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          👋 Welcome back, Dr. {doctorName}
        </h2>
        <p className="text-2xl text-gray-600">{currentDate}</p>

        <div className="flex items-center gap-5">
          <span
            className={`w-5 h-5 rounded-full transition-colors duration-300 ${
              isAvailable ? "bg-green-500" : "bg-red-500"
            }`}
            aria-label={isAvailable ? "Available" : "Unavailable"}
          ></span>
          <span className="text-2xl text-gray-800 font-semibold">
            {isAvailable ? "You are available" : "You are unavailable"}
          </span>
          <button
            onClick={() => setIsAvailable(!isAvailable)}
            className="text-indigo-700 underline text-2xl font-semibold hover:text-indigo-900 transition-colors duration-300"
            aria-pressed={!isAvailable}
          >
            {isAvailable ? "Go Offline" : "Go Online"}
          </button>
        </div>

        <p className="text-2xl italic text-blue-600 mt-4">
          🧠 "Your compassion makes a difference today."
        </p>
      </div>

      {/* Right Profile */}
      <div className="flex-shrink-0">
        {profilePicture ? (
          <img
            src={profilePicture}
            alt="Doctor"
            className="w-36 h-36 md:w-72 md:h-72 object-cover rounded-full border-4 border-gray-300 shadow-lg"
          />
        ) : (
          <div className="w-36 h-36 md:w-72 md:h-72 flex items-center justify-center bg-gray-300 rounded-full border-4 border-gray-300 shadow-lg">
            <FiUser className="text-gray-700 text-8xl md:text-[9rem]" />
          </div>
        )}
      </div>
    </div>
  );
}
