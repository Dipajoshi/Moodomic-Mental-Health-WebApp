import React from "react";
import DipaImage from "../../assets/dipaPic.jpg"; 
import DipakImage from "../../assets/dipakPic.jpg";
import AnuradhaImage from "../../assets/anuradhaPic.jpg"; 
import { FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa"; 

const teamMembers = [
  {
    name: "Dipa",
    role: "Frontend Developer",
    description:
      "A passionate designer and frontend developer with an eye for detail. Dipa focuses on creating user-friendly and beautiful interfaces.",
    image: DipaImage,
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/dipa-joshi-548a79233/",
      twitter: "https://x.com/iamdeepa12",
      github: "https://github.com/Dipajoshi",
    },
  },
  {
    name: "Dipak",
    role: "Backend Developer",
    description:
      "With expertise in backend development and project management, Dipak ensures the smooth running of our application and team.",
    image: DipakImage,
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/dipak-raj-giri-970069234/",
      twitter: "https://x.com/giridipAKM",
      github: "https://github.com/Dipakrajgiri",
    },
  },

];

const MeetTheTeam = () => {
  return (
    <section className="bg-[#F3FAFD] py-20 px-6 sm:px-10 md:px-16">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-[#24305E] mb-12">Meet Our Team 👥</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-12">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 mx-auto mb-6 rounded-full object-cover"
              />
              <h3 className="text-xl font-semibold text-[#24305E]">{member.name}</h3>
              <p className="text-md text-gray-600">{member.role}</p>
              <p className="text-sm text-gray-500 mt-4">{member.description}</p>

              {/* Social Media Links with Icons */}
              <div className="mt-6 flex justify-center gap-4">
                {member.socialLinks.linkedin && (
                  <a
                    href={member.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-2xl"
                  >
                    <FaLinkedin />
                  </a>
                )}
                {member.socialLinks.twitter && (
                  <a
                    href={member.socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-600 text-2xl"
                  >
                    <FaTwitter />
                  </a>
                )}
                {member.socialLinks.github && (
                  <a
                    href={member.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-800 hover:text-black text-2xl"
                  >
                    <FaGithub />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetTheTeam;
